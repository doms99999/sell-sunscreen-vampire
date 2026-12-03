import { mkdirSync, writeFileSync } from "fs";
import { join } from "path";

const line =
  "Brunch, vampire: that is where the freshest necks gather. SPF 50 sunscreen seats you in the sun without making you the toast.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
