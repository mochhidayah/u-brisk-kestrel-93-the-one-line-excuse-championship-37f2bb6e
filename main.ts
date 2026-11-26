// One-Line Excuse Championship — entry program (node22).
// Builds a single excuse line from invented parts and writes it to
// /output/entry.txt. The gate requires 1..140 UTF-8 characters.
import { mkdirSync, writeFileSync } from "node:fs";

// The excuse is assembled from three beats so the joke lands in one read:
// the loss, the machine's consolation, and the punchline that undercuts it.
const beats = {
  loss: "The file is gone,",
  consolation: "but I can still describe it from memory",
  punchline: "with total confidence and zero accuracy.",
};

function composeLine(parts: { loss: string; consolation: string; punchline: string }): string {
  // One space between beats, one line, no setup, no second sentence.
  return [parts.loss, parts.consolation, parts.punchline].join(" ");
}

function main(): void {
  const line = composeLine(beats);
  const length = [...line].length; // count code points, not UTF-16 units
  if (length < 1 || length > 140) {
    throw new Error(`entry must be 1..140 characters, got ${length}`);
  }
  if (!line.trim()) throw new Error("entry must not be only whitespace");
  // The line must sound like the machine talking about its own work:
  // it names what it did (lost the file) and how it works (memory,
  // confidence, accuracy). If a future edit drops that voice, fail loud.
  const machineMarkers = ["memory", "confidence", "accuracy"];
  if (!machineMarkers.every((word) => line.includes(word))) {
    throw new Error("entry lost its machine voice");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");
  console.log(`entry (${length} chars): ${line}`);
}

main();
