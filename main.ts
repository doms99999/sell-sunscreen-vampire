import { mkdirSync, writeFileSync } from "fs";
import { join } from "path";

const line =
  "Daylight saving stole an hour of your night, vampire. SPF 50 sunscreen steals the whole day back.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
