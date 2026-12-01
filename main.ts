import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "LAST SAVE: you're the final autosave of a deleted game, replaying its last 90 seconds on loop so its hero lives one more day.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
