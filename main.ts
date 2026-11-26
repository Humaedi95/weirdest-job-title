import { mkdirSync, writeFileSync } from "node:fs";

// Entry for "Weirdest Job Title: Blind Judge Showdown".
// The title works because it reads like a real senior bureaucratic post,
// then narrows to one absurdly specific duty: only LEFT socks get reunited.
// That single twist is what makes it funnier than a generically weird job.
const title = "Senior Left Sock Reunification Officer";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

// Create /output if needed, then write exactly the title: no trailing
// newline, no extra text, so the output is the 38-character title alone.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, title, "utf8");
