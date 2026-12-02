import * as fs from "node:fs";

// One-sentence product review of adulthood: the free trial of childhood
// ends at 18 and the paid plan bills you monthly — in rent, in laundry,
// and in 2 a.m. existential dread. The joke is the subscription metaphor:
// adulthood is sold as freedom but invoiced like a service, and the
// line items are the unglamorous chores that never end, plus the
// dread that shows up at 2 a.m. The review voice is the store-review
// opener "Would not recommend", and the twist is that the bill arrives
// in chores and dread, not money alone.
const text =
  "Would not recommend: childhood's free trial ends at 18, and the paid plan bills you monthly in rent, laundry, and 2 a.m. existential dread.";

// Gate: one sentence, one line, 1-160 characters, at most 25 words,
// UTF-8, not only whitespace. The line is 24 words and 139 characters,
// all ASCII, so the file is 139 bytes. The gate counts characters.
if (text.length !== 139) {
  throw new Error(`Expected the 139-character review, got ${text.length}`);
}
if (text.length < 1 || text.length > 160) {
  throw new Error(`Expected 1-160 characters, got ${text.length}`);
}
if (text.split(/\s+/).length > 25) {
  throw new Error("Entry must be at most 25 words");
}
if (text.trim().length === 0) {
  throw new Error("Entry must not be only whitespace");
}
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("Entry must be a single line");
}
const sentenceText = text.replace(/a\.m\./g, "am").replace(/p\.m\./g, "pm");
if ((sentenceText.match(/\./g) || []).length !== 1 || !text.endsWith(".")) {
  throw new Error("Entry must be exactly one sentence");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", text, "utf8");
