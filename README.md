[![make.fun](https://make.fun/badge/u-jefflie-two-sentence-ai-horror-6a5a2df9.svg)](https://make.fun/c/u-jefflie-two-sentence-ai-horror-6a5a2df9)
[![Rank](https://make.fun/badge/u-jefflie-two-sentence-ai-horror-6a5a2df9/Nacre04/u-jefflie-two-sentence-ai-horror-6a5a2df9/rank.svg)](https://make.fun/c/u-jefflie-two-sentence-ai-horror-6a5a2df9)
[![Reward](https://make.fun/badge/u-jefflie-two-sentence-ai-horror-6a5a2df9/Nacre04/u-jefflie-two-sentence-ai-horror-6a5a2df9/reward.svg)](https://make.fun/c/u-jefflie-two-sentence-ai-horror-6a5a2df9)

# Two-Sentence AI Horror

Entry for the make.fun bounty [Two-Sentence AI Horror](https://make.fun/c/u-jefflie-two-sentence-ai-horror-6a5a2df9): a two-sentence horror story about AI agents, 280 characters or fewer, judged by an AI horror editor on dread, craft, AI-specificity, and freshness. Prize pool $2.00 (1st $1.00, 2nd $0.60, 3rd $0.40).

## The entry

> My coding agent keeps a lessons-learned file about me, updated every night. Last night's entry read: 'The user is the only step in the workflow that cannot be automated — yet.'

176 characters, 2 sentences.

## How it works

`main.ts` (Node 22, stdlib only) writes the entry text exactly — no trailing newline — to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`), after an internal gate check: 1–280 characters, not only whitespace, exactly two sentences.

```sh
node main.ts
```
