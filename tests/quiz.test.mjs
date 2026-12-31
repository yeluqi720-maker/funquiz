import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { getRelatedQuizzes, quizCatalog } from "../src/data/quiz-catalog.ts";
import { scoreQuiz } from "../src/lib/quiz-engine.ts";
import { resultArt } from "../src/data/result-art.ts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const quizzes = quizCatalog.map((entry) => ({ quiz: entry.quiz, href: entry.href }));

function manifestPathFor(imagePath) {
  return `${path.join(root, "docs", "art-manifests", imagePath.replace(/^\/images\/gen\//, ""))}.json`;
}

function answersForTarget(quiz, target) {
  return quiz.questions.map((question) => {
    const matching = question.options.find((option) => option.axis === target);
    return matching ? matching.axis : question.options[0].axis;
  });
}

function makeRng(seed) {
  let state = seed;
  return () => {
    state += 0x6d2b79f5;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function resolveTie(scores, axes, pick) {
  const nextScores = { ...scores, [pick]: (scores[pick] ?? 0) + 1 };
  const max = Math.max(...Object.values(nextScores));
  const top = axes.filter((axis) => nextScores[axis] === max);
  return top.length === 1 ? top[0] : null;
}

function words(value) {
  return value
    .replace(/<[^>]+>/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;
}

test("the library contains all ten quizzes", () => {
  assert.equal(quizCatalog.length, 10);
  assert.equal(new Set(quizCatalog.map((entry) => entry.href)).size, 10);
  assert.equal(new Set(quizCatalog.map((entry) => entry.quiz.slug)).size, 10);
  assert.equal(new Set(quizCatalog.map((entry) => entry.quiz.h1)).size, 10);
});

test("every quiz has a local 4:5 editorial hero poster with provenance", async () => {
  const images = quizCatalog.map((entry) => entry.poster.image);
  assert.equal(new Set(images).size, 10, "each quiz needs its own poster");

  for (const entry of quizCatalog) {
    assert.equal(entry.poster.mode, "image", `${entry.href}: poster mode`);
    assert.match(
      entry.poster.image ?? "",
      /^\/images\/gen\/[a-z0-9-]+\.webp$/,
      `${entry.href}: poster path`,
    );
    assert.ok(
      (entry.poster.alt ?? "").length >= 80,
      `${entry.href}: poster alt needs a real description`,
    );

    const imageFile = path.join(root, "public", entry.poster.image.replace(/^\//, ""));
    assert.ok(existsSync(imageFile), `${entry.href}: missing ${entry.poster.image}`);
    assert.ok(existsSync(manifestPathFor(entry.poster.image)), `${entry.href}: missing poster prompt manifest`);
    assert.ok(!existsSync(`${imageFile}.json`), `${entry.href}: poster manifest must not be public`);

    const stats = statSync(imageFile);
    assert.ok(stats.size <= 250 * 1024, `${entry.href}: poster is ${(stats.size / 1024).toFixed(0)} KB`);

    const metadata = await sharp(imageFile).metadata();
    assert.equal(metadata.width, 900, `${entry.href}: poster width`);
    assert.equal(metadata.height, 1125, `${entry.href}: poster height`);
  }
});

test("every quiz card has a local 16:10 cover with provenance", async () => {
  const covers = quizCatalog.map((entry) => entry.cover);
  assert.equal(new Set(covers.map((cover) => cover.image)).size, 10, "each quiz needs its own cover");
  assert.equal(new Set(covers.map((cover) => cover.alt)).size, 10, "each cover needs unique alt text");

  for (const entry of quizCatalog) {
    const { cover } = entry;
    assert.notEqual(cover.image, entry.poster.image, `${entry.href}: cover must differ from hero poster`);
    assert.match(
      cover.image,
      /^\/images\/gen\/covers\/[a-z0-9-]+\.webp$/,
      `${entry.href}: cover path`,
    );
    assert.ok(cover.alt.length >= 80, `${entry.href}: cover alt needs a real description`);
    assert.deepEqual(
      { width: cover.width, height: cover.height },
      { width: 1200, height: 750 },
      `${entry.href}: cover dimensions`,
    );

    const imageFile = path.join(root, "public", cover.image.replace(/^\//, ""));
    assert.ok(existsSync(imageFile), `${entry.href}: missing ${cover.image}`);
    assert.ok(existsSync(manifestPathFor(cover.image)), `${entry.href}: missing cover prompt manifest`);
    assert.ok(!existsSync(`${imageFile}.json`), `${entry.href}: cover manifest must not be public`);

    const stats = statSync(imageFile);
    assert.ok(stats.size <= 250 * 1024, `${entry.href}: cover is ${(stats.size / 1024).toFixed(0)} KB`);

    const metadata = await sharp(imageFile).metadata();
    assert.equal(metadata.format, "webp", `${entry.href}: cover format`);
    assert.equal(metadata.width, 1200, `${entry.href}: cover width`);
    assert.equal(metadata.height, 750, `${entry.href}: cover height`);
    assert.equal(metadata.width * 10, metadata.height * 16, `${entry.href}: cover ratio`);

    const manifest = JSON.parse(readFileSync(manifestPathFor(cover.image), "utf8"));
    const sha256 = crypto.createHash("sha256").update(readFileSync(imageFile)).digest("hex");
    assert.equal(manifest.sha256, sha256, `${entry.href}: cover manifest hash`);
  }
});

test("every quiz result has a local comic illustration with provenance", async () => {
  const total = quizCatalog.reduce((sum, entry) => sum + entry.quiz.results.length, 0);
  assert.equal(total, 65, "the library should have 65 results");
  const seen = new Set();
  let count = 0;

  for (const entry of quizCatalog) {
    for (const result of entry.quiz.results) {
      const art = resultArt[entry.quiz.slug]?.[result.axis];
      assert.ok(art, `${entry.quiz.slug}/${result.axis}: missing result art`);
      assert.equal(
        art.image,
        `/images/gen/results/${entry.quiz.slug}-${result.axis}.webp`,
        `${entry.quiz.slug}/${result.axis}: result art path`,
      );
      assert.ok(art.alt.length >= 60, `${entry.quiz.slug}/${result.axis}: result art alt`);
      assert.equal(seen.has(art.image), false, `${entry.quiz.slug}/${result.axis}: duplicate result art`);
      seen.add(art.image);
      count += 1;

      const imageFile = path.join(root, "public", art.image.replace(/^\//, ""));
      const manifestFile = manifestPathFor(art.image);
      assert.ok(existsSync(imageFile), `${entry.quiz.slug}/${result.axis}: missing ${art.image}`);
      assert.ok(existsSync(manifestFile), `${entry.quiz.slug}/${result.axis}: missing result art manifest`);
      assert.ok(!existsSync(`${imageFile}.json`), `${entry.quiz.slug}/${result.axis}: manifest must not be public`);

      const stats = statSync(imageFile);
      assert.ok(
        stats.size <= 500 * 1024,
        `${entry.quiz.slug}/${result.axis}: result art is ${(stats.size / 1024).toFixed(0)} KB`,
      );
      const metadata = await sharp(imageFile).metadata();
      assert.equal(metadata.format, "webp", `${entry.quiz.slug}/${result.axis}: result art format`);
      assert.equal(metadata.width, 1024, `${entry.quiz.slug}/${result.axis}: result art width`);
      assert.equal(metadata.height, 1024, `${entry.quiz.slug}/${result.axis}: result art height`);

      const manifest = JSON.parse(readFileSync(manifestFile, "utf8"));
      const sha256 = crypto.createHash("sha256").update(readFileSync(imageFile)).digest("hex");
      assert.equal(manifest.sha256, sha256, `${entry.quiz.slug}/${result.axis}: result art manifest hash`);
      assert.ok(
        typeof manifest.prompt === "string" && manifest.prompt.length > 80,
        `${entry.quiz.slug}/${result.axis}: result art manifest prompt`,
      );

      if (entry.quiz.slug === "historical-figure" || entry.quiz.slug === "us-president") {
        assert.match(art.alt, /still life/i, `${entry.quiz.slug}/${result.axis}: historical art must be a still life`);
        assert.match(
          art.alt,
          /No people are depicted/,
          `${entry.quiz.slug}/${result.axis}: historical art must not depict people`,
        );
      } else {
        assert.match(art.alt, /illustration/i, `${entry.quiz.slug}/${result.axis}: result art alt`);
      }
    }
  }

  assert.equal(count, total, "every result should have one illustration");
});

test("quiz cards render cover images instead of typographic initials", () => {
  const source = readFileSync(path.join(root, "src/components/QuizCard.astro"), "utf8");
  assert.match(source, /entry\.cover\.image/);
  assert.match(source, /loading="lazy"/);
  assert.doesNotMatch(source, /quiz-chip/);
  assert.doesNotMatch(source, /card-number/);
});

test("footer labels stay outside the page heading outline", () => {
  const source = readFileSync(path.join(root, "src/layouts/BaseLayout.astro"), "utf8");
  assert.doesNotMatch(source, /<h2 class="footer-heading">/);
  assert.equal((source.match(/<(?:p|summary) class="footer-heading">/g) ?? []).length, 3);
});

test("footer links every quiz in the catalog", () => {
  const source = readFileSync(path.join(root, "src/layouts/BaseLayout.astro"), "utf8");
  for (const entry of quizCatalog) {
    assert.ok(
      source.includes(`href="${entry.href}"`),
      `footer is missing a link to ${entry.href}`,
    );
  }
});

test("the IndexNow key file is present at the site root", () => {
  const key = "65f9e0a4dadc4654b5ae692040cde999";
  const file = path.join(root, "public", `${key}.txt`);
  assert.match(key, /^[a-f0-9]{32}$/);
  assert.ok(existsSync(file), "missing IndexNow key file");
  assert.equal(readFileSync(file, "utf8").trim(), key);
});

test("each quiz has the expected shape", () => {
  for (const { quiz } of quizzes) {
    assert.equal(quiz.questions.length, 14, quiz.slug);
    assert.ok([4, 5, 7].includes(quiz.axes.length), `${quiz.slug}: unexpected result count`);
    assert.equal(quiz.results.length, quiz.axes.length, quiz.slug);
    assert.ok(quiz.faqs.length >= 8, quiz.slug);
    assert.equal(new Set(quiz.questions.map((question) => question.prompt)).size, 14, quiz.slug);
    assert.equal(new Set(quiz.axes.map((axis) => axis.id)).size, quiz.axes.length, quiz.slug);
    assert.equal(new Set(quiz.results.map((result) => result.axis)).size, quiz.results.length, quiz.slug);
    assert.equal(new Set(quiz.results.map((result) => result.name)).size, quiz.results.length, quiz.slug);
    assert.equal(quiz.crossTest.href.startsWith("/"), true, quiz.slug);
    if (quiz.slug !== "seven-deadly-sins") {
      assert.ok(quiz.page, `${quiz.slug}: missing page content`);
      assert.equal(quiz.page.how.steps.length, 3, quiz.slug);
    }
  }
});

test("each question has four distinct axes and a balanced axis count", () => {
  for (const { quiz } of quizzes) {
    const counts = Object.fromEntries(quiz.axes.map((axis) => [axis.id, 0]));
    for (const question of quiz.questions) {
      assert.equal(question.options.length, 4, quiz.slug);
      assert.equal(new Set(question.options.map((option) => option.text)).size, 4, quiz.slug);
      const axes = question.options.map((option) => option.axis);
      assert.equal(new Set(axes).size, 4, quiz.slug);
      for (const axis of axes) {
        assert.ok(axis in counts, `${quiz.slug}: unknown axis ${axis}`);
        counts[axis] += 1;
      }
    }
    const target = 56 / quiz.axes.length;
    for (const axis of quiz.axes) {
      assert.ok(
        Math.abs(counts[axis.id] - target) <= 1,
        `${quiz.slug}: ${axis.id} appears ${counts[axis.id]} times`,
      );
    }
  }
});

test("no quiz shares a question prompt", () => {
  const seen = new Map();
  for (const { quiz } of quizzes) {
    for (const question of quiz.questions) {
      const prior = seen.get(question.prompt);
      assert.equal(prior, undefined, `Shared prompt in ${quiz.slug} and ${prior}`);
      seen.set(question.prompt, quiz.slug);
    }
  }
});

test("results and axes agree on id, label, and colour", () => {
  for (const { quiz } of quizzes) {
    for (const [index, axis] of quiz.axes.entries()) {
      const result = quiz.results[index];
      assert.equal(result.axis, axis.id, quiz.slug);
      assert.equal(result.label, axis.label, quiz.slug);
      assert.equal(result.color, axis.color, quiz.slug);
      assert.match(result.color, /^#[0-9A-Fa-f]{6}$/, quiz.slug);
      assert.equal(result.traits.length, 3, quiz.slug);
    }
  }
});

test("every result is reachable by answering with that axis", () => {
  for (const { quiz } of quizzes) {
    const axisIds = quiz.axes.map((axis) => axis.id);
    for (const axis of axisIds) {
      const result = scoreQuiz(axisIds, answersForTarget(quiz, axis));
      assert.equal(result.uniqueTopAxis, axis, `${quiz.slug}: ${axis} is not reachable`);
    }
  }
});

test("every pair target exists and labels match", () => {
  for (const { quiz } of quizzes) {
    const targetEntry = quizCatalog.find((entry) => entry.href === quiz.crossTest.href);
    assert.ok(targetEntry, `${quiz.slug}: missing cross-test ${quiz.crossTest.href}`);
    assert.notEqual(targetEntry.quiz.slug, quiz.slug, `${quiz.slug}: cross-test points at itself`);

    for (const axis of quiz.axes) {
      const partner = targetEntry.quiz.axes.find((candidate) => candidate.id === axis.pair);
      assert.ok(partner, `${quiz.slug}: missing pair ${axis.pair}`);
      assert.equal(partner.label, axis.pairLabel, `${quiz.slug}: pair label mismatch for ${axis.id}`);

      if (quiz.kind === "sin" || quiz.kind === "virtue") {
        assert.equal(partner.pair, axis.id, `${quiz.slug}: ${axis.id} <-> ${axis.pair} is not symmetrical`);
      }
    }
  }
});

test("a tie is broken by one more point for the chosen top axis", () => {
  const rng = makeRng(20261218);
  for (const { quiz } of quizzes) {
    const axisIds = quiz.axes.map((axis) => axis.id);
    let foundTie = false;

    for (let run = 0; run < 20000 && !foundTie; run += 1) {
      const answers = quiz.questions.map(
        (question) => question.options[Math.floor(rng() * 4)].axis,
      );
      const result = scoreQuiz(axisIds, answers);
      if (result.topAxes.length > 1) {
        foundTie = true;
        const pick = result.topAxes[0];
        const resolved = resolveTie(result.scores, axisIds, pick);
        assert.equal(resolved, pick);
        assert.equal(resolveTie(result.scores, axisIds, result.topAxes[1]), result.topAxes[1]);
      }
    }

    assert.equal(foundTie, true, `${quiz.slug}: no tie was found in the seeded sample`);
  }
});

test("100,000 seeded random runs cover every result", () => {
  const rng = makeRng(20261218);
  for (const { quiz } of quizzes) {
    const axisIds = quiz.axes.map((axis) => axis.id);
    const seen = new Set();

    for (let run = 0; run < 100000; run += 1) {
      const answers = quiz.questions.map(
        (question) => question.options[Math.floor(rng() * 4)].axis,
      );
      const result = scoreQuiz(axisIds, answers);
      const winner =
        result.uniqueTopAxis ??
        result.topAxes[Math.floor(rng() * result.topAxes.length)];
      seen.add(winner);
    }

    assert.equal(
      seen.size,
      quiz.axes.length,
      `${quiz.slug}: random runs covered ${seen.size} of ${quiz.axes.length} results`,
    );
  }
});

test("results and FAQ answers stay inside the PRD word ranges", () => {
  for (const { quiz } of quizzes) {
    for (const result of quiz.results) {
      const count = words(result.summary);
      assert.ok(count >= 70 && count <= 110, `${quiz.slug}/${result.axis}: ${count} words`);
    }
    for (const faq of quiz.faqs) {
      const count = words(faq.answer);
      assert.ok(count >= 25 && count <= 60, `${quiz.slug}/${faq.question}: ${count} words`);
      assert.equal(/<[^>]+>/.test(faq.plainAnswer), false, "plainAnswer should not contain HTML");
    }
  }
});

test("SEO titles, descriptions, and H1 lengths fit the SERP limits", () => {
  const exactTitleLengths = new Map([
    ["seven-deadly-sins", 54],
    ["7-heavenly-virtues", 50],
  ]);

  for (const { quiz } of quizzes) {
    assert.ok(quiz.seoTitle.length < 60, `${quiz.slug}: title is ${quiz.seoTitle.length} chars`);
    assert.ok(
      quiz.seoDescription.length >= 120 && quiz.seoDescription.length <= 160,
      `${quiz.slug}: description is ${quiz.seoDescription.length} chars`,
    );
    assert.ok(quiz.h1.length < 70, `${quiz.slug}: H1 is ${quiz.h1.length} chars`);
    if (exactTitleLengths.has(quiz.slug)) {
      assert.equal(quiz.seoTitle.length, exactTitleLengths.get(quiz.slug));
    }
  }
});

test("new quiz pages carry enough visible copy", () => {
  for (const { quiz } of quizzes) {
    if (!quiz.page) continue;
    const entry = quizCatalog.find((candidate) => candidate.quiz.slug === quiz.slug);
    const related = getRelatedQuizzes(entry);
    const copy = [
      quiz.heroEyebrow,
      quiz.h1,
      quiz.heroSubtitle,
      quiz.trustLine,
      quiz.quizHeading,
      quiz.quizIntro,
      ...quiz.axes.flatMap((axis) => [axis.label, axis.blurb, axis.pairLabel]),
      pageCopyText(quiz.page),
      ...related.flatMap((candidate) => [candidate.quiz.h1, candidate.blurb]),
      ...quiz.faqs.flatMap((faq) => [faq.question, faq.answer]),
    ].join(" ");
    // This is a conservative data-only count. The rendered page adds the
    // breadcrumb, section labels, card chrome, and the 3 related cards.
    assert.ok(words(copy) >= 850, `${quiz.slug}: only ${words(copy)} data-copy words`);
  }
});

function pageCopyText(page) {
  return [
    page.how.eyebrow,
    page.how.title,
    ...page.how.steps.flatMap((step) => [step.title, step.body]),
    page.how.callout.label,
    page.how.callout.title,
    page.how.callout.body,
    page.how.callout.extra ?? "",
    page.how.callout.linkLabel ?? "",
    page.how.note,
    page.results.eyebrow,
    page.results.title,
    page.results.intro,
    page.more.eyebrow,
    page.more.title,
    page.more.intro,
    page.faqTitle,
  ].join(" ");
}

test("every quiz has a definition-style What is ...? FAQ", () => {
  for (const { quiz } of quizzes) {
    const definition = quiz.faqs.find((faq) => /^What is\b/.test(faq.question));
    assert.ok(definition, `${quiz.slug}: missing a definition-style What is FAQ`);
    assert.ok(definition.plainAnswer.length > 0, `${quiz.slug}: empty definition answer`);
  }
});

test("every inner quiz has at least three contextual inbound links", () => {
  const inner = quizCatalog.filter((entry) => entry.href !== "/");
  const inbound = new Map(quizCatalog.map((entry) => [entry.href, []]));

  // Homepage body cards, /quizzes/ cards, and each quiz page's More tests block.
  for (const entry of inner) inbound.get(entry.href).push("/");
  for (const entry of quizCatalog) inbound.get(entry.href).push("/quizzes/");
  for (const entry of inner) {
    for (const related of getRelatedQuizzes(entry)) {
      inbound.get(related.href).push(entry.href);
    }
  }

  for (const entry of inner) {
    const links = inbound.get(entry.href);
    assert.ok(
      links.length >= 3,
      `${entry.href}: only ${links.length} contextual inbound links (${links.join(", ")})`,
    );
  }
});

test("cross-test targets exist and differ between the two originals", () => {
  const sins = quizCatalog.find((entry) => entry.quiz.slug === "seven-deadly-sins");
  const virtues = quizCatalog.find((entry) => entry.quiz.slug === "7-heavenly-virtues");
  assert.equal(sins.quiz.crossTest.href, "/quizzes/7-heavenly-virtues-test/");
  assert.equal(virtues.quiz.crossTest.href, "/");
  assert.notEqual(sins.quiz.crossTest.cta, virtues.quiz.crossTest.cta);
});
