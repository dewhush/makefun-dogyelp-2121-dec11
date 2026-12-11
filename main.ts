import { mkdirSync, writeFileSync } from "node:fs";
// Iter3 winner: raccoon-with-mortgage toast + feet-as-real-estate, 188/199 chars.
const line = "Three stars. You eat toast over the sink like a raccoon with a mortgage. But you let me sit on your feet while you cook, and that's prime real estate. Would renew; would not eat the toast.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(line, line.length);
