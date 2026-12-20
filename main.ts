// One-line excuse for missing a meeting.
// The twist: the calendar entry was so vague that even its
// owner treated it as private and stayed away.
// Sayable to a boss in one sentence.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "I put the meeting in my calendar as 'important thing' and then respected my own privacy.";
const maxChars = 150;

function validate(text: string): void {
  if (!text.trim()) throw new Error("empty entry");
  if ([...text].length > maxChars) throw new Error("over gate");
  if (text.includes("\n")) throw new Error("must be one line");
}

validate(excuse);
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse, { mode: 0o644 });
