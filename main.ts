// Placard from 3026 — a museum wall card for an electric rice cooker.
// Writes one single-sentence placard to /output/entry.txt and validates it
// against the competition gate: UTF-8 text, 1-280 characters, one sentence.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Rice cooker, steel and steam, c. 2024, kept a single pot of rice warm for eleven hours while its household ate nothing else, its red light meaning cooking, its green light meaning waiting, and no living person able to explain the difference.";

// Gate: 1-280 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-280 gate`);
}

// Gate: exactly one sentence. A sentence ends on terminal punctuation that is
// followed by a capitalised word or the end of the text — so the abbreviation
// in "c. 2024" (period followed by a digit) is not counted as a sentence end.
const sentenceEnds = (ENTRY.match(/[.!?](?=\s+[A-Z]|$)/g) ?? []).length;
if (sentenceEnds !== 1 || !ENTRY.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars, 1 sentence)`);
