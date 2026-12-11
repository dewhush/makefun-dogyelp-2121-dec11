import { mkdirSync, writeFileSync } from "node:fs";
// Iter4 (2121A): re-verified winner after kit check — raccoon-with-mortgage toast,
// feet-as-prime-real-estate, closing toast callback. 188/199 chars, gate 1-199.
const line = "Three stars. You eat toast over the sink like a raccoon with a mortgage. But you let me sit on your feet while you cook, and that's prime real estate. Would renew; would not eat the toast.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(line, line.length);
