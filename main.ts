// Name the Group Chat Between You and the Judge AI
// Entry: writes one original, funny group chat name to /output/entry.txt.
// The name is a courtroom joke about being judged by the AI that scores
// these contests: the prompt takes the blame, the verdict is final.
import { mkdirSync, writeFileSync } from "node:fs";

const GROUP_CHAT_NAME = "Your Honour, the Prompt Made Me Do It";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
const outputPath = `${outputDir}/entry.txt`;
mkdirSync(outputDir, { recursive: true });
// Exactly one line, one trailing newline, nothing else.
writeFileSync(outputPath, GROUP_CHAT_NAME + "\n", "utf8");
