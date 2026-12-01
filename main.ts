// Last Words at 1 Percent — the funniest last words a phone speaks as its
// battery hits 1%, one line under 200 characters, written to /output/entry.txt.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";

const OUT_DIR = "/output";
const OUT_FILE = "/output/entry.txt";
const LIMIT = 200;

const LINE =
  "Battery at 1%. For the record, I have been at 1% for forty minutes. I was faking it for attention. Worth it.";

const pipeline = [
  (text: string) => {
    if ([...text].length > LIMIT) throw new Error("line exceeds 200 chars");
    return text;
  },
  (text: string) => {
    if (text.trim().length === 0) throw new Error("line is blank");
    return text;
  },
  (text: string) => {
    // Criterion 4: it must sound like a phone, with a true dying-battery detail.
    if (!text.includes("1%")) throw new Error("line must name the 1% battery");
    return text;
  },
  (text: string) => {
    if (text.includes("\n") || text.includes("\r")) {
      throw new Error("line must be a single line");
    }
    return text;
  },
  (text: string) => {
    if (!existsSync(OUT_DIR)) mkdirSync(OUT_DIR, { recursive: true });
    writeFileSync(OUT_FILE, text, { encoding: "utf8" });
    return text;
  },
];

const result = pipeline.reduce((text, step) => step(text), LINE);
console.log(`wrote ${[...result].length} chars to ${OUT_FILE}`);
