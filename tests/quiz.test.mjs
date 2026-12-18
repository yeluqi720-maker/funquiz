import test from "node:test";
import assert from "node:assert/strict";
import { sinsQuiz } from "../src/data/quiz-sins.ts";
import { virtuesQuiz } from "../src/data/quiz-virtues.ts";
import { scoreQuiz } from "../src/lib/quiz-engine.ts";

const quizzes = [
  { quiz: sinsQuiz, other: virtuesQuiz, titleLength: 47, descriptionLength: 144 },
  { quiz: virtuesQuiz, other: sinsQuiz, titleLength: 46, descriptionLength: 149 },
];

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

test("each quiz has the expected shape", () => {
  for (const { quiz } of quizzes) {
    assert.equal(quiz.questions.length, 14);
    assert.equal(quiz.axes.length, 7);
    assert.equal(quiz.results.length, 7);
    assert.equal(quiz.faqs.length, 8);
    assert.equal(new Set(quiz.questions.map((question) => question.prompt)).size, 14);
    assert.equal(new Set(quiz.results.map((result) => result.axis)).size, 7);
    assert.equal(new Set(quiz.results.map((result) => result.name)).size, 7);
  }
});

test("each question has four distinct axes and every axis appears eight times", () => {
  for (const { quiz } of quizzes) {
    const counts = Object.fromEntries(quiz.axes.map((axis) => [axis.id, 0]));
    for (const question of quiz.questions) {
      assert.equal(question.options.length, 4);
      assert.equal(new Set(question.options.map((option) => option.text)).size, 4);
      const axes = question.options.map((option) => option.axis);
      assert.equal(new Set(axes).size, 4);
      for (const axis of axes) {
        assert.ok(axis in counts, `Unknown axis ${axis}`);
        counts[axis] += 1;
      }
    }
    for (const axis of quiz.axes) {
      assert.equal(counts[axis.id], 8, `${quiz.slug}: ${axis.id} appears ${counts[axis.id]} times`);
    }
  }
});

test("the two quizzes do not share question prompts", () => {
  const sinsPrompts = new Set(sinsQuiz.questions.map((question) => question.prompt));
  for (const question of virtuesQuiz.questions) {
    assert.equal(sinsPrompts.has(question.prompt), false, `Shared prompt: ${question.prompt}`);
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

test("fixed pairs are bidirectional across the two quizzes", () => {
  for (const { quiz, other } of quizzes) {
    for (const axis of quiz.axes) {
      const partner = other.axes.find((candidate) => candidate.id === axis.pair);
      assert.ok(partner, `${quiz.slug}: missing pair ${axis.pair}`);
      assert.equal(partner.pair, axis.id, `${quiz.slug}: ${axis.id} <-> ${axis.pair} is not symmetrical`);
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

test("100,000 seeded random runs cover all seven results", () => {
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

    assert.equal(seen.size, 7, `${quiz.slug}: random runs covered ${seen.size} results`);
  }
});

test("results and FAQ answers stay inside the PRD word ranges", () => {
  for (const { quiz } of quizzes) {
    for (const result of quiz.results) {
      const words = result.summary.split(/\s+/).filter(Boolean).length;
      assert.ok(words >= 70 && words <= 110, `${quiz.slug}/${result.axis}: ${words} words`);
    }
    for (const faq of quiz.faqs) {
      const words = faq.answer
        .replace(/<[^>]+>/g, " ")
        .split(/\s+/)
        .filter(Boolean).length;
      assert.ok(words >= 25 && words <= 60, `${quiz.slug}/${faq.question}: ${words} words`);
      assert.equal(/<[^>]+>/.test(faq.plainAnswer), false, "plainAnswer should not contain HTML");
    }
  }
});

test("SEO titles, descriptions, and H1 lengths match the PRD", () => {
  for (const { quiz, titleLength, descriptionLength } of quizzes) {
    assert.equal(quiz.seoTitle.length, titleLength);
    assert.equal(quiz.seoDescription.length, descriptionLength);
    assert.equal(quiz.h1.length, quiz.kind === "sin" ? 22 : 23);
  }
});

test("the cross-test target exists and differs between quizzes", () => {
  assert.equal(sinsQuiz.crossTest.href, "/quizzes/7-heavenly-virtues-test/");
  assert.equal(virtuesQuiz.crossTest.href, "/");
  assert.notEqual(sinsQuiz.crossTest.cta, virtuesQuiz.crossTest.cta);
});
