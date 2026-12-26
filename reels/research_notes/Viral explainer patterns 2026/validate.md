# Out-of-sample test of two Shorts title patterns (26 Dec 2026)

**Result: neither pattern was confirmed. The test is too small to prove either one useless.**

288 Shorts, 8 new channels, 16 hits (hit = at least 5x the channel's own median).

| Rule | Hits, rule yes | Hits, rule no | Hits expected by chance within channels | p (rule helps) |
|---|---|---|---|---|
| A: starts with "Why" | 2/39 (5.1%) | 14/249 (5.6%) | 1.54 | 0.49 |
| B: odd act | 0/78 (0%) | 16/210 (7.6%) | 0.81 | 1.00 |
| B, 23 borderline titles also counted yes | 1/101 (1.0%) | 15/187 (8.0%) | 1.99 | 0.92 |

p is one-sided, 20,000 shuffles inside each channel. The raw yes/no gap for B is mostly channel mix, so use the "expected" column.
B's zero is also not evidence that odd-act titles hurt (p for "lower" = 0.41).

## Per channel

| Channel | Subs | Shorts | Median views | A yes | A no | B yes | B no |
|---|---|---|---|---|---|---|---|
| What Gives? | 110K | 20 | 15,000 | 0/0 | 1/20 | 0/0 | 1/20 |
| SynthEd Science & Facts | 80.4K | 48 | 3,400 | 0/0 | 8/48 | 0/1 | 8/47 |
| But Why? History Explained | 196 | 48 | 1,200 | 1/14 | 0/34 | 0/13 | 1/35 |
| Tracing Science | 280K | 25 | 144,000 | 0/1 | 3/24 | 0/0 | 3/25 |
| cartoon animal facts | 222 | 48 | 1,350 | 0/4 | 0/44 | 0/37 | 0/11 |
| Low Poly Shorts | 1.34M | 48 | 4,100,000 | 1/18 | 2/30 | 0/6 | 3/42 |
| Stickman Explains (@stickmanexplainsfacts) | 2.65K | 29 | 1,300 | 0/2 | 0/27 | 0/0 | 0/29 |
| Short Loop | 21 | 22 | 436 | 0/0 | 0/22 | 0/21 | 0/1 |

Dropping any one channel does not rescue either rule (see `validate.py` output).

## Limits
- **The coding was not blind.** YouTube's page text shows titles and views together, so the views were seen before coding. Titles were then saved separately, shuffled and coded from a list without views, but this is weaker than the planned blind coding. 23 doubtful titles were coded "no" and tested separately as "yes"; one of them is a hit ("You've Never Touched Anything", 13.4x).
- **Low power.** Only 16 hits. 58 of the 78 odd-act titles sit in two tiny channels (cartoon animal facts, Short Loop) that had no hits at all, so those titles could not show an effect. Only But Why?, Low Poly and SynthEd tested B at all (20 yes titles); only But Why?, Low Poly and Tracing Science tested A (33 yes titles).
- Half of the hits (8/16) are from SynthEd, all plant/animal life-cycle style titles. This was noticed after seeing data, so it is an idea, not a finding.
- Low Poly's older Shorts have more views than its newer ones, so age is mixed into its hits. Upload dates were not shown.
- Low Poly is over 300K subscribers. SynthEd is AI nature footage with some Hindi titles. View counts are YouTube's rounded figures.

## Method
- Channels came from YouTube topic searches filtered to channels (animated history / science / animal facts, illustrated history, stickman explains, 3D curious facts, strange true stories, cartoon explains why), not from popularity sorting.
- All Shorts shown on the first load of the Latest tab were recorded. Most hashtags, some emojis and some repeated translations were trimmed from titles; "#shorts" at the start was removed before applying rule A.
- Opened but not used: Animated History (no Shorts tab), Borderline History (11 Shorts), oddtoon (2), Explained 3D (1), @StickmanExplains-01 (list did not load in the page text).

## Lengths
Not available. One Short was opened (Low Poly, "You've Never Touched Anything"); the player said "Video unavailable" and the page showed no length, so this was stopped.

Files: `validate.json` (data), `validate_codes.json` (rule B yes and borderline IDs), `validate.py` (analysis).
