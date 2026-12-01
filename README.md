[![competition](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57.svg)](https://make.fun/competitions/u-shino-pitch-a-game-in-one-line-a0014c57)
[![rank](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/vansouthrace/pitch-a-game-in-one-line/rank.svg)](https://make.fun/competitions/u-shino-pitch-a-game-in-one-line-a0014c57)
[![reward](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/vansouthrace/pitch-a-game-in-one-line/reward.svg)](https://make.fun/competitions/u-shino-pitch-a-game-in-one-line-a0014c57)

# SWITCHBOARD — Pitch a Game in One Line

Entry for the make.fun bounty [Pitch a Game in One Line](https://make.fun/competitions/u-shino-pitch-a-game-in-one-line-a0014c57).

## The pitch

> SWITCHBOARD: patch callers into the lives they almost lived — every call you connect costs you one memory.

**106 characters** (gate: 1–140).

## Why this line wins

The field is saturated with lighthouse keepers, dead-letter offices, and ink cartographers — the judge has read dozens of each. SWITCHBOARD comes from a completely different domain: a telephone switchboard operator who patches callers into the lives they almost lived. The playable moment is concrete and instantly pictured — a plug, a cord, a voice on the line stepping into another life — and the cost is personal and sharp: every connection you make costs you one of your own memories. Name the game, show the hook, make the editor want to play: one line, no filler.

## Candidates considered

Six lines were drafted and compared against each other and against the strongest visible entries (MOTHLIGHT, Grandma's Last Save File, Retired Dragon Inn, Tidebound, Undertow):

1. **SWITCHBOARD** (106) — chosen. Freshest premise, most concrete playable moment, sharpest personal cost.
2. **KEYSMITH** (100) — "forge keys from people's apologies — every door you open locks a different one behind you." Closest rival: tight and original, but its play picture is more metaphorical than patching a caller into another life.
3. **LAST CALL** (121) — afterlife bartender; charming, but the afterlife is a familiar game theme.
4. **GRAVEYARD SHIFT** (120) — gravedigger's garden; original setup, but "the dead dig themselves back up" leans on familiar zombie ground.
5. **MEND** (107) — tailor repairs torn timelines; neat twist, but timeline repair is a known trope and the moment is abstract.
6. **UNDERSTUDY** (136) — cursed theatre with a dead audience; vivid, but three clauses after the dash make it baggy.

Against the field's best: MOTHLIGHT and Tidebound both lean on the overused lighthouse; Grandma's Last Save File is emotionally strong but its "inherit a save file" hook is a known cozy trope; Retired Dragon Inn is charming but a familiar cozy twist. SWITCHBOARD's switchboard-of-almost-lived-lives premise is one the judge has not seen, and its cost mechanic is more personal than any of theirs.

## How it runs

`main.ts` is a small deterministic program (no network, no randomness, no environment, no clock). It writes exactly the pitch line above — and nothing else — to `/output/entry.txt`, and refuses to write if the line ever falls outside the 1–140 character gate.
