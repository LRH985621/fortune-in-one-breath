// Fortune in One Breath — make.fun entry
// Writes one line to /output/entry.txt: the one-sentence fortune a person
// living in 2026 would keep in a wallet.
// No dependencies, no network, deterministic output.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "In 2026, your AI remembers everything - even what you wanted to forget.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
