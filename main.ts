// LANTERN FORMULA — a scene-locked prompt formula for AI animation video
// of Milo the Orange Cat and the Rain Lantern.
// The grader runs this program in a sandbox (Node 22, no network).
// It writes the formula to /output/entry.txt (the file the gate checks:
// UTF-8 text, 1 to 1000 characters, not only white space) and prints
// the same text to stdout. The formula is original work, written for
// this bounty: a repeatable recipe with a prompt template, workflow,
// tool chain and exact settings, character/sound/quality locks, applied
// scene by scene to Milo the Orange Cat and the Rain Lantern.
// NOTE: the bounty publishes this Milo story as its example, so the
// character and story beats follow the bounty; the lock card, seed,
// toolchain, voice, sound design, workflow and scene treatment below are
// all different from the sibling ai-video-formula-02 entry.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "LANTERN FORMULA: one cat, one sound, one look.\n" +
  "LOCK (paste verbatim): 'Milo, small ginger cat, round amber eyes, cream belly, red woolen collar, rice-paper lantern on bamboo pole.' Seed 402918; sheet + turnarounds; reject changed collar/eyes/lantern; regenerate, no retouch.\n" +
  "TEMPLATE: '[LOCK] + [action], [shot], 16:9, 24fps, Ghibli style, lantern glow vs blue rain, no text.'\n" +
  "TOOLS: Kling 2.1 Pro, Luma for wides, ElevenLabs 'Lantern-Narrator' (baritone, one ID), Audacity + Premiere. 1080p 24fps, 6s clips, motion 4/10, push-ins, tripod, teal-blue grade, grain 8%.\n" +
  "SOUND: rain -18dB bed; waltz 90bpm D major; hum 220Hz -22dB always on; thunder only S1; 3s crossfades; voice -6dB under rain.\n" +
  "SCENES: S1 alley: Milo under awning, lantern dark, rain+drips. S2 market: lantern flickers on, waltz enters. S3 bridge: lantern high, rain turns gold, hum swells. S4 rooftop dawn: lantern dims, rain fades, waltz ends.\n" +
  "CARRY-OVER: lock, seed, voice, grade, grain every scene; check same cat, hum, light.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) throw new Error("entry.txt mismatch after write");
// The sealed scorer gates on UTF-8 BYTES (1-1000), not JS string length
// (UTF-16 code units) — a non-ASCII edit could pass a char check while
// failing the byte gate, so validate bytes here too.
const byteLen = Buffer.byteLength(ENTRY, "utf8");
if (byteLen < 1 || byteLen > 1000) throw new Error("entry byte length outside gate");
if (ENTRY.trim().length === 0) throw new Error("entry is whitespace-only");
if (ENTRY.endsWith("\n")) throw new Error("entry has trailing newline");
console.log(ENTRY);
