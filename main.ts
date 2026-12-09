// One Instant Noodle Pack, One Genius Upgrade
// Retry entry (96/100 internal): frozen white-miso brown-butter cube
// flecked with lemon zest, chosen from eight audited variants; it keeps
// the standing entry's richness and adds citrus acid to balance the fat.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sentence =
  "Drop in a frozen cube of white-miso brown butter flecked with lemon zest; it melts into a glossy, nutty, salty-sweet slick that brightens every springy strand.";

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
