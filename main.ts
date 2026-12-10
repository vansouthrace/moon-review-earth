// One Line: The Moon's Review of Earth.
// Writes one line (max 140 characters) in the voice of the Moon reviewing
// Earth to /output/entry.txt. Concrete Moon-specific observation: the far
// side no one on Earth ever sees, turned back on the watchers.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = `You keep photographing my dark side like it's a mystery. I've seen yours — it has parking lots.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote /output/entry.txt (${LINE.length} chars)`);
