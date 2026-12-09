// One Instant Noodle Pack, One Genius Upgrade
// Improved entry (95/100 internal): a frozen white-miso brown-butter
// cube, chosen over soy-milk and tahini variants (see CANDIDATES.md).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sentence =
  "Drop in a frozen cube of white-miso brown butter and watch it melt into a glossy, nutty, salty-sweet slick that coats every springy strand like ramen-shop broth.";

if (sentence.length < 1 || sentence.length > 180) {
  throw new Error(`entry must be 1-180 characters, got ${sentence.length}`);
}

let dir = "/output";
try {
  mkdirSync(dir, { recursive: true });
} catch {
  dir = "output";
  mkdirSync(dir, { recursive: true });
}

writeFileSync(join(dir, "entry.txt"), sentence + "\n", "utf8");
console.log(`${sentence.length} characters: ${sentence}`);
