import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const letter = `Hey,

I know that sick, hollow feeling — staring at the screen, replaying the click, wishing you could reach back five minutes and grab your own hand. Don't bury it in shame. Almost everyone who stays in crypto has a story like yours; mine still makes my stomach drop.

Here's the one lesson I actually kept: slow is a feature. Before any transfer or trade, I pause, re-read the address and amount out loud, and ask, "Would I still do this tomorrow?" If the answer wobbles, I wait.

You lost money, not your worth, and not your future here. Rest, write down what happened while it's fresh, then come back smaller and steadier. I'm here — no lecture, just company.

— Your friend`;

const chars = [...letter].length;
if (chars < 1 || chars > 700 || letter.trim().length === 0) {
  throw new Error(`entry.txt must be 1-700 characters, got ${chars}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), letter, "utf8");
console.log(`Wrote entry.txt (${chars} characters) to ${outDir}`);
