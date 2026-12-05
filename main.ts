import { mkdirSync, writeFileSync } from "node:fs";
// A steady hand keeps the small details in view.

const entry = "BTC fails to reclaim $46,000 today and slips to $44,500 as trapped buyers sell every bounce.";

const outputPath = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(outputPath, entry, "utf8");
