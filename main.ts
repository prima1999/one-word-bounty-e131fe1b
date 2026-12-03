import { writeFileSync, mkdirSync } from "node:fs";

const word = "hiraeth";
const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(dir, { recursive: true });
writeFileSync(dir + "/entry.txt", word + "\n");
