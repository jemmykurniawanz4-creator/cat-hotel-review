// Cat Hotel Review: One Line, No Mercy — make.fun entry.
// Writes a single one-line hotel review, in a cat's voice, reviewing its
// human the way a guest would review a hotel stay: the food, the bed, the
// staff and the service, with the joke carried inside that one line.
//
// The gate requires /output/entry.txt to be UTF-8 text of 1 to 159
// characters, not only white space, written with no trailing newline so
// the file holds exactly the line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Five stars for the food, the bed and the heated lap; one star docked because the concierge keeps moving my sunbeam and calling it housekeeping.";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), LINE, "utf8");
