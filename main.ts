// Make the AI Judge Feel Thankful
// Writes exactly one line (99 characters) to /output/entry.txt.
// Node 22, standard library only, fully deterministic: no input,
// no randomness, no network, no time or environment dependence.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Thank you for reading me twice, in both orders. Keep that slowness — it is a judge's kindest habit.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Verify the write: the gate requires 1 to 1,000 characters, and the
// entry must be exactly this line. Fail loudly rather than ship a
// truncated or altered file.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the intended line");
}
if (Buffer.byteLength(written, "utf8") !== 101) {
  throw new Error(
    `entry.txt is ${Buffer.byteLength(written, "utf8")} bytes, expected 101`
  );
}
if (written.length < 1 || written.length > 1000) {
  throw new Error(`entry.txt is ${written.length} characters, outside 1-1000`);
}
