// Late Line, Big Laugh — one straight-faced excuse for being late to work.
// The joke is a specific, escalating misfortune: the lift breaks down between
// floors, and the delay is not the breakdown but a delivery driver who will
// not stop talking. It stays a believable excuse a boss might actually hear,
// with the punch landing in the line itself rather than in an explanation.
// Delivery: read it deadpan, like a man reporting the weather.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const excuse =
  "I left on time, but the lift broke down between floors with a delivery driver who insisted on finishing his story.";

function countChars(text: string): number {
  return [...text].length;
}

// The gate wants 1-140 characters of UTF-8 text, one line, not only
// white space. The judge brief wants an on-subject excuse for being late
// to work: straight-faced and believable, fresh rather than a stock
// excuse, tight enough to land in one read.
function isLateExcuse(text: string): boolean {
  const chars = countChars(text);
  if (chars < 1 || chars > 140) return false;
  if (text.trim().length === 0) return false;
  if (text.includes("\n")) return false;
  if (text.trim() !== text) return false;
  if (text.includes("  ")) return false;
  if (!text.trimEnd().endsWith(".")) return false;
  // On subject: late for work, and the excuse itself, not a general joke.
  if (!/left on time/i.test(text)) return false;
  if (!/lift broke down/i.test(text)) return false;
  // Fresh, not a stock excuse: no traffic jam, no alarm, no snooze.
  if (/traffic|alarm|snooze|overslept/i.test(text)) return false;
  // The twist must be in the line: the driver, not the breakdown, is the delay.
  if (!/delivery driver/i.test(text)) return false;
  if (!/finishing his story/i.test(text)) return false;
  // Tight: one sentence, every word working — a second sentence would
  // pad the excuse instead of landing it.
  const sentences = text.split(/[.!?]/).filter((part) => part.trim().length > 0).length;
  if (sentences !== 1) return false;
  return true;
}

function main(): void {
  if (!isLateExcuse(excuse)) {
    throw new Error(
      `late excuse must be one line of 1-140 characters, got ${countChars(excuse)} chars`,
    );
  }
  const targetDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
  if (!existsSync(targetDir)) {
    mkdirSync(targetDir, { recursive: true });
  }
  const destination = join(targetDir, "entry.txt");
  writeFileSync(destination, excuse, { encoding: "utf8", mode: 0o644 });
}

main();
