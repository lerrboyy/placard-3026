// Placard from 3026 — a museum wall card from the year 3026 explaining one
// ordinary 2026 household object (an electric rice cooker) to future
// archaeologists. Writes exactly one sentence to /output/entry.txt.
//
// Competition: u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae
// Gate: UTF-8 text, 1-280 characters, not only whitespace, one sentence.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";

// The wall card. One sentence, deadpan curatorial voice: object name,
// materials, date, then the concrete particulars — keep-warm mode, eleven
// hours, the red and green lights — stated as plain curatorial fact.
const ENTRY =
  "Rice cooker, steel and steam, c. 2024, kept a single pot of rice warm " +
  "for eleven hours while its household ate nothing else, its red light " +
  "meaning cooking, its green light meaning waiting, and no living person " +
  "able to explain the difference.";

// Gate validation: length, non-whitespace, and exactly one sentence.
// A sentence boundary is a terminator followed by a capital letter or the
// end of the text, so the abbreviation in "c. 2024" is not counted as one.
// Also rejects leading/trailing whitespace and doubled spaces, which would
// waste characters and break the flat wall-card presentation.
function validate(text: string): void {
  if (text.length < 1 || text.length > 280) {
    throw new Error(`entry length ${text.length} outside 1-280 characters`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (text !== text.trim() || text.includes("  ")) {
    throw new Error("entry has leading/trailing whitespace or doubled spaces");
  }
  const boundaries = text.match(/[.!?](?=\s+[A-Z]|$)/g) ?? [];
  if (boundaries.length !== 1 || !text.endsWith(".")) {
    throw new Error("entry must be exactly one sentence");
  }
}

function sha256(text: string): string {
  return createHash("sha256").update(text, "utf8").digest("hex");
}

function main(): void {
  validate(ENTRY);
  const outDir = "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  // Read-back gate: what landed on disk must be byte-identical to the
  // validated text, so a partial or corrupted write fails loudly here.
  const onDisk = readFileSync(outPath, "utf8");
  if (onDisk !== ENTRY) {
    throw new Error("read-back mismatch: /output/entry.txt differs from entry");
  }
  if (sha256(onDisk) !== sha256(ENTRY)) {
    throw new Error("read-back hash mismatch");
  }
  console.log(
    `wrote ${outPath} (${ENTRY.length} chars) sha256=${sha256(ENTRY)}`,
  );
}

main();
