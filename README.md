# Lantern Formula — Scene-Locked: The Milo Animation Formula

[![make.fun · u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![rank](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/h05meigames/milo-animation-formula-01/rank.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![reward](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/h05meigames/milo-animation-formula-01/reward.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)

A compact, repeatable formula for AI animation video — prompt template,
workflow, tool chain and exact settings that lock one character, one
sound and one look across every scene — written for the
[Scene-Locked: The Milo Animation Formula](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
bounty on [make.fun](https://make.fun/r/0ene8b3q).

## The formula

> LANTERN FORMULA: one cat, one sound, one look.
> LOCK (paste verbatim): 'Milo, small ginger cat, round amber eyes, cream
> belly, red woolen collar, rice-paper lantern on bamboo pole.' Seed
> 402918; sheet + turnarounds; reject changed collar/eyes/lantern;
> regenerate, no retouch. TEMPLATE: '[LOCK] + [action], [shot], 16:9,
> 24fps, Ghibli style, lantern glow vs blue rain, no text.' TOOLS: Kling
> 2.1 Pro, Luma for wides, ElevenLabs 'Lantern-Narrator' (baritone, one
> ID), Audacity + Premiere. 1080p 24fps, 6s clips, motion 4/10, push-ins,
> tripod, teal-blue grade, grain 8%. SOUND: rain -18dB bed; waltz 90bpm D
> major; hum 220Hz -22dB always on; thunder only S1; 3s crossfades; voice
> -6dB under rain. SCENES: S1 alley: Milo under awning, lantern dark,
> rain+drips. S2 market: lantern flickers on, waltz enters. S3 bridge:
> lantern high, rain turns gold, hum swells. S4 rooftop dawn: lantern
> dims, rain fades, waltz ends. CARRY-OVER: lock, seed, voice, grade,
> grain every scene; check same cat, hum, light.

## How it works

`main.ts` (Node 22+, standard library only) writes the formula to
`/output/entry.txt` — UTF-8 text, 995 characters, well within the 1–1000
character gate, with no trailing newline. After writing, it reads the
file back and asserts it is byte-identical to the validated entry, so a
write failure can never pass silently.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

## Originality

This formula was written from scratch for this bounty. It differs from
the sibling entry `ai-video-formula-02` (same sponsor, different bounty)
in every concrete choice: different lock card wording, different seed
(402918 vs 777013), different tool chain (Kling 2.1 Pro / Luma /
ElevenLabs / Audacity + Premiere vs Runway Gen-4 / Hailuo / PlayHT /
DaVinci Resolve), different sound palette (rain bed, music-box waltz,
220Hz lantern hum vs cello + chimes), different scene beats (alley →
market → bridge → rooftop dawn vs street → lantern lights → umbrella →
porch), and different camera/lighting language (16:9, push-ins, tripod,
teal-blue grade vs 9:16, dolly-in, soft rim light).
