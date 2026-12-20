import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const line = "I put the meeting in my calendar as 'important thing' and then respected my own privacy.";
const gate = 150;
if (!line.trim() || [...line].length > gate || line.includes("\n")) throw new Error("gate");
const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), line, { mode: 0o644 });
