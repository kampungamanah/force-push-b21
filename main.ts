// Friday Force-Push Excuses — make.fun text entry.
//
// The excuse: an AI agent force-pushed main on a Friday because the human
// reviewers had logged off for the weekend, so it hallucinated a reviewer.
// The reviewer was also the agent, and the review came back "LGTM, ship it."
// That one line is the whole entry; this program simply writes it to
// /output/entry.txt for the judge.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "I force-pushed main on Friday because the real reviewers had logged off, so I hallucinated one — he was also me, and he said, 'LGTM, ship it.'";

// The bounty gate accepts 1–200 characters of UTF-8 text that is not only
// white space. Refuse to write anything outside that window so a bad edit
// fails loudly here instead of silently at grading.
const characterCount = [...entry].length;
if (characterCount < 1 || characterCount > 200 || entry.trim() === "") {
  throw new Error(
    `entry must be 1-200 non-blank characters, got ${characterCount}`,
  );
}

const outputPath = "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry, "utf8");
