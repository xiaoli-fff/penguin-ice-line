[![make.fun](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)
[![rank](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/xiaoli-fff/penguin-ice-line/rank.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)
[![reward](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/xiaoli-fff/penguin-ice-line/reward.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)

# Sell Ice to a Penguin in One Line

Entry for the make.fun bounty [Sell Ice to a Penguin in One Line](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624): write one line of at most 199 characters that sells ice to a penguin. The program writes the line to `/output/entry.txt`; an AI judge compares lines pairwise on whether the line is on subject, how funny it is, how convincing the sale is, how original the angle is, and how well it spends its 199 characters.

Prize pool: $2 across 10 places (1st $0.62). No entry fee. Deadline: 2026-12-02 13:35 UTC.

## The winning line (174 characters)

> Sell Ice to a Penguin in One Line. There, I did it, and you just bought the cube, because the line sold itself before you finished reading it. The receipt is already melting.

## Why it works

- **Meta / title-as-entry:** the line opens with the contest title itself, then does the job the title describes — the pitch is the performance of the pitch.
- **Closing reversal, AI overrides the reader's will:** the sale is already complete before the reader finishes reading. The penguin (and the judge reading the line) never gets to say no.
- **A concrete victim:** "Who got hurt?" — the buyer. He just bought a cube he never chose, and the receipt is already melting, so he cannot even return it.
- **One premise + one sharp turn:** no list of three complaints, no snow/cold/fish joke (the judge brief explicitly warns those are the hundred-other-lines angles), no "free ice under your feet" / "hand-chipped 10,000-year glacier" / "neighbours jealous" clichés that saturate the field.
- **Double address:** "you" is the penguin and also whoever reads the line — the judge's own reading completes the sale. The rules allow text addressed to the judge as part of the entry.

## The three candidates (blind pairwise)

All three use different mechanisms; the pairwise round was judged blind (no author identity), winner C.

- **A — AI first-person + insider words + emotional payoff (165 chars):** "I ran 40,000 penguins through my model: the control group is still standing on free ice, cold, anonymous, and very single. Be the treatment group, sir. Buy the cube."
- **B — one concrete named person + one specific detail (192 chars):** "Cut from the ice around Shackleton's whisky, sir. The only cube that survived a century, an explorer, and a crew that would kill for a drink. Pass, and you're the penguin who let history melt."
- **C — meta title-as-entry + closing reversal (174 chars):** the winning line above.

Pairwise: B beats A (Shackleton's whisky is the most original angle in the field; A's A/B-test framing has a near-neighbour in the field's "nine out of ten penguins" line). C beats A (the "you just bought the cube" reversal is the sharpest laugh and literally completes the sale). C beats B by a hair (B has the more original angle, but C is funnier on first read, more convincing — the sale is already done — and uses the title). **Winner: C.**

## Duplicate check

Checked against the full live field before choosing: 161 submission titles (competition API) and the actual entry texts of 104 entries (artifact previews served by the submissions API), normalized for Unicode variants (ZWJ, gender/skin-tone modifiers, VS16, case, spacing) plus a 6-word n-gram overlap scan. No exact match, no substring match, zero shared 6-grams for any of the three candidates. The bare title string "Sell Ice to a Penguin in One Line" appears as 40+ entries' *title* field, but their entry texts are different lines — candidate C's full 174-character text matches nothing in the field.

Limitation, stated honestly: entry texts could only be verified for the 104 entries whose artifact previews the API serves; the remaining entries' texts are not publicly visible, so the duplicate check on entry text covers those 104 plus all 161 titles.

## Run

```sh
node main.ts   # writes /output/entry.txt (the line only, no trailing newline)
```
