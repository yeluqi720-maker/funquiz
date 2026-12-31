// Builds the result-art prompts and the typed result-art map.
// Usage:
//   node scripts/result-art.mjs --specs
//   node scripts/result-art.mjs --data
//   node scripts/result-art.mjs --check

import { existsSync, mkdirSync, readdirSync, renameSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { quizCatalog } from "../src/data/quiz-catalog.ts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const STILL_LIFE_SLUGS = new Set(["historical-figure", "us-president"]);
const STYLE =
  "Modern Western comic book illustration, American editorial cartoon style, bold black ink outlines, flat cel shading, subtle halftone dots, hand-inked linework, cream paper texture.";
const NEGATIVE =
  "No text, no letters, no numbers, no logos, no watermark, no speech balloons with writing.";

const SUBJECTS = {
  "seven-deadly-sins::pride": "a confident fictional young adult in a berry-red motorcycle jacket holding a phone up like a spotlight, chin raised, self-assured smirk",
  "seven-deadly-sins::greed": "a stylish fictional young adult hugging an armful of shopping bags and keepsake boxes, eyes gleaming at one more shiny thing",
  "seven-deadly-sins::lust": "a charismatic fictional young adult leaning in with a warm sparkler, neon glow on their face, playful grin",
  "seven-deadly-sins::envy": "a fictional young adult glancing sideways at a friend's glowing phone while holding their own, wry half-smile",
  "seven-deadly-sins::gluttony": "a cheerful fictional young adult with an overflowing plate of pastries and snacks, taking another bite",
  "seven-deadly-sins::wrath": "a fictional young adult striking a match, sharp eyebrows, sparks and embers flying",
  "seven-deadly-sins::sloth": "a relaxed fictional young adult lounging in a soft robe with a blanket and a mug, blissfully unbothered",

  "7-heavenly-virtues::humility": "a modest fictional young adult standing quietly with hands in pockets, calm proud smile, no spotlight",
  "7-heavenly-virtues::charity": "a fictional young adult handing over a bag of groceries and a folded coat with an open gesture",
  "7-heavenly-virtues::chastity": "a fictional young adult holding a single flower, focused calm expression, one clear path",
  "7-heavenly-virtues::kindness": "a fictional young adult offering a soft blanket and a warm smile, gentle posture",
  "7-heavenly-virtues::temperance": "a fictional young adult calmly balancing a tray with one small treat and a glass of water",
  "7-heavenly-virtues::patience": "a fictional young adult waiting beside a small sprouting plant with a cup of tea, patient smile",
  "7-heavenly-virtues::diligence": "a fictional young adult at a workbench finishing a crafted object, sleeves rolled up, focused",

  "love-language::words": "a fictional young adult holding a folded handwritten note near their heart, warm smile",
  "love-language::time": "two fictional young adults at a long table with no phones, leaning in and laughing together",
  "love-language::gifts": "a fictional young adult tying a ribbon on a small gift box, careful and happy",
  "love-language::acts": "a fictional young adult clearing a kitchen sink with sleeves rolled up, warm everyday moment",
  "love-language::touch": "a fictional young adult leaning a shoulder against a close friend, gentle and comfortable",

  "attachment-style::secure": "a fictional young adult standing balanced with open posture, one hand extended and one resting on their own chest, calm",
  "attachment-style::anxious": "a fictional young adult checking a phone message with a worried expression, slightly hunched",
  "attachment-style::avoidant": "a fictional young adult standing near an open door, stepping back, guarded but thoughtful",
  "attachment-style::fearful": "a fictional young adult reaching forward while pulling back, push-and-pull body language, conflicted",

  "green-flag::safe-harbor": "a fictional young adult holding a warm lamp and a blanket, sitting with a friend who is confiding in them",
  "green-flag::hype-person": "a fictional young adult cheering with both arms up, confetti, huge proud grin",
  "green-flag::calm-fixer": "a fictional young adult fixing a bicycle with a wrench, calm and focused",
  "green-flag::boundary-keeper": "a fictional young adult making a calm, polite no gesture, steady eye contact",
  "green-flag::curious-one": "a fictional young adult leaning in with a notebook and an asking expression, following up",
  "green-flag::long-game": "a fictional young adult at an ordinary kitchen table on a Tuesday evening, two mugs, steady presence",
  "green-flag::straight-shooter": "a fictional young adult speaking plainly with a direct, kind gaze, simple gesture",

  "group-chat-role::organizer": "a fictional young adult with a paper planner and phone, pointing at a calendar, organizing a plan",
  "group-chat-role::meme-dealer": "a fictional young adult laughing at a phone screen, holding up a second phone, playful",
  "group-chat-role::therapist": "a fictional young adult at 2 a.m. with a mug and a phone, listening with a soft expression",
  "group-chat-role::ghost": "a fictional young adult lurking quietly behind a doorway with a phone, only half in the frame",
  "group-chat-role::overthinker": "a fictional young adult typing on a phone with three empty speech bubbles floating nearby, anxious",
  "group-chat-role::chaos-agent": "a fictional young adult with car keys and a wild grin, changing the plan at night",
  "group-chat-role::hype-person": "a fictional young adult cheering like a publicist, arms wide, big all-caps energy without any letters",

  "core-aesthetic::minimal": "a fictional young adult in a minimal cream outfit in an empty sunlit room with one plant",
  "core-aesthetic::y2k": "a fictional young adult in a shiny chrome Y2K outfit with a flip phone and holographic accessories",
  "core-aesthetic::coastal": "a fictional young adult in linen setting a table outdoors, salt air and soft ocean light",
  "core-aesthetic::dark-academia": "a fictional young adult in tweed with a stack of old books in a candlelit library",
  "core-aesthetic::cottagecore": "a fictional young adult baking bread in a cozy kitchen with wildflowers, flour on hands",
  "core-aesthetic::streetwear": "a fictional young adult in streetwear on a city sidewalk, holding a camera, confident",
  "core-aesthetic::clean": "a fictional young adult with a glossy skincare routine at a bathroom mirror, towel and fresh face",

  "fourth-wing-dragon::storm": "a fictional young adult dragon rider beside an original storm dragon with lightning in the sky, windblown",
  "fourth-wing-dragon::shadow": "a fictional young adult beside an original shadow dragon wrapped in mist, quiet and watchful",
  "fourth-wing-dragon::ember": "a fictional young adult beside an original ember dragon with warm sparks, firelight on faces",
  "fourth-wing-dragon::tide": "a fictional young adult beside an original tide dragon rising from water, cool blue-green light",
  "fourth-wing-dragon::frost": "a fictional young adult beside an original frost dragon with snow and a small notebook, precise and calm",
  "fourth-wing-dragon::gold": "a fictional young adult beside an original gold dragon with treasure and warm golden light, playful",
  "fourth-wing-dragon::bone": "a fictional young adult beside an original bone dragon with pale scales and a careful, thoughtful gaze",

  "historical-figure::cleopatra": "an ornate hand mirror, a folded papyrus scroll, a pearl, and a reed pen on a draped table",
  "historical-figure::leonardo": "an open notebook of sketches, a quill, brass gears, and a small wooden bird model",
  "historical-figure::joan": "a plain banner, a torch, and a simple sword resting on a stone floor",
  "historical-figure::ada": "punch cards, brass gears, and a small mechanical loom on a worktable",
  "historical-figure::marco": "a compass, a hand-drawn map, spice pouches, and a travel case",
  "historical-figure::marie": "glass flasks, a glowing sample, and a notebook on a lab bench",
  "historical-figure::napoleon": "a rolled map, a compass, a chess piece, and a stack of sealed letters",

  "us-president::washington": "a cornerstone block, a compass, and a fragment of a classical column",
  "us-president::lincoln": "a long wooden table, a candle, and a stack of letters",
  "us-president::theodore": "a trail signpost, a lantern, and a pair of worn boots",
  "us-president::fdr": "a vintage radio, a warm lamp, and a comfortable armchair",
  "us-president::kennedy": "a stage spotlight, an empty chair, and a microphone",
  "us-president::reagan": "a single clean script page, a pen, and a tidy desk lamp",
  "us-president::obama": "a stack of briefing folders, a microphone, and a cup of coffee",
};

function resultArtPath(slug, axis) {
  return `/images/gen/results/${slug}-${axis}.webp`;
}

function buildEntries() {
  const entries = [];
  for (const entry of quizCatalog) {
    const { quiz } = entry;
    const stillLife = STILL_LIFE_SLUGS.has(quiz.slug);
    for (const result of quiz.results) {
      const key = `${quiz.slug}::${result.axis}`;
      const subject = SUBJECTS[key];
      if (!subject) throw new Error(`Missing result-art subject for ${key}`);
      const mood = `Visual mood: "${result.name}" — ${result.hook}`;
      const prompt = stillLife
        ? `${STYLE} Symbolic still life, no people, no faces, no portraits: ${subject}. Dynamic comic-panel composition. ${mood} Cream paper background (#FFF6EA), berry red (#C8283F), marigold (#FFC93C), ink black (#1C1630), accent ${result.color}. ${NEGATIVE}`
        : `${STYLE} Original fictional young adult character, ${subject}. Waist-up three-quarter portrait, expressive face, dynamic comic-panel composition, modern stylish outfit. ${mood} Key traits: ${result.traits.join(", ")}. Cream paper background (#FFF6EA), berry red (#C8283F), marigold (#FFC93C), ink black (#1C1630), accent ${result.color}. ${NEGATIVE} No real person, no celebrity likeness.`;
      const alt = stillLife
        ? `Western-comic still life for the "${result.name}" result: ${subject}. No people are depicted.`
        : `Western-comic illustration for the "${result.name}" result: ${subject}.`;
      entries.push({
        slug: quiz.slug,
        axis: result.axis,
        name: result.name,
        stillLife,
        image: resultArtPath(quiz.slug, result.axis),
        out: `../../public${resultArtPath(quiz.slug, result.axis)}`,
        alt,
        palette: `#FFF6EA,#C8283F,#FFC93C,#1C1630,${result.color}`,
        prompt,
      });
    }
  }
  return entries;
}

function writeSpecs() {
  const entries = buildEntries();
  const dir = path.join(root, "artifacts", "result-art");
  mkdirSync(dir, { recursive: true });
  const chunks = [[], [], [], []];
  entries.forEach((entry, index) => chunks[index % chunks.length].push(entry));
  chunks.forEach((chunk, index) => {
    const spec = chunk.map(({ out, prompt, palette }) => ({
      out,
      preset: null,
      size: "1024x1024",
      width: 1024,
      palette,
      prompt,
    }));
    const file = path.join(dir, `spec-${index + 1}.json`);
    writeFileSync(file, `${JSON.stringify(spec, null, 2)}\n`, "utf8");
    console.log(`${path.relative(root, file)}: ${spec.length} prompts`);
  });
  writeFileSync(
    path.join(dir, "entries.json"),
    `${JSON.stringify(entries, null, 2)}\n`,
    "utf8",
  );
  console.log(`result art: ${entries.length} entries`);
}

function writeData() {
  const entries = buildEntries();
  const lines = [
    "// Generated by scripts/result-art.mjs. Do not edit by hand.",
    "export interface ResultArtEntry {",
    "  image: string;",
    "  alt: string;",
    "}",
    "",
    "export const resultArt: Record<string, Record<string, ResultArtEntry>> = {",
  ];
  let slug = "";
  for (const entry of entries) {
    if (entry.slug !== slug) {
      if (slug) lines.push("  },");
      slug = entry.slug;
      lines.push(`  ${JSON.stringify(entry.slug)}: {`);
    }
    lines.push(
      `    ${JSON.stringify(entry.axis)}: { image: ${JSON.stringify(entry.image)}, alt: ${JSON.stringify(entry.alt)} },`,
    );
  }
  lines.push("  },", "};", "");
  const file = path.join(root, "src", "data", "result-art.ts");
  writeFileSync(file, lines.join("\n"), "utf8");
  console.log(`${path.relative(root, file)}: ${entries.length} entries`);
}

function moveManifests() {
  const publicDir = path.join(root, "public", "images", "gen", "results");
  const docsDir = path.join(root, "docs", "art-manifests", "results");
  mkdirSync(docsDir, { recursive: true });
  let moved = 0;
  for (const file of readdirSync(publicDir)) {
    if (!file.endsWith(".webp.json")) continue;
    renameSync(path.join(publicDir, file), path.join(docsDir, file));
    moved += 1;
  }
  console.log(`result art manifests: moved ${moved}`);
}

function check() {
  const entries = buildEntries();
  const missing = [];
  for (const entry of entries) {
    const image = path.join(root, "public", entry.image.replace(/^\//, ""));
    const manifest = path.join(
      root,
      "docs",
      "art-manifests",
      entry.image.replace(/^\/images\/gen\//, ""),
    ) + ".json";
    if (!existsSync(image)) missing.push(entry.image);
    if (!existsSync(manifest)) missing.push(`${manifest}`);
  }
  if (missing.length > 0) {
    console.error(`result art missing ${missing.length} files:\n${missing.join("\n")}`);
    process.exitCode = 1;
    return;
  }
  console.log(`result art: ${entries.length} images and manifests present`);
}

const args = new Set(process.argv.slice(2));
if (args.has("--specs")) writeSpecs();
if (args.has("--data")) writeData();
if (args.has("--manifests")) moveManifests();
if (args.has("--check")) check();
if (!args.has("--specs") && !args.has("--data") && !args.has("--manifests") && !args.has("--check")) {
  console.log("usage: node scripts/result-art.mjs --specs | --data | --manifests | --check");
}
