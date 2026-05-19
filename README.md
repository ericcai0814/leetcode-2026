# leetcode-2026

Public LeetCode practice log for the 2026 job-hunt cycle. Every problem ships
as a TypeScript solution alongside its Vitest test file — the goal is not
volume but **pattern coverage with verified correctness**.

## Stack

- **Language**: TypeScript (alignment with the Vue → React migration in progress)
- **Test runner**: [Vitest](https://vitest.dev/) — same framework I drove adoption for at work
- **Package manager**: bun

## Run

```bash
bun install
bun test                       # all tests
bun test 0001-two-sum          # one problem
bun run typecheck              # tsc --noEmit
```

## Layout

```
leetcode-2026/
├── 0001-two-sum.ts
├── 0001-two-sum.test.ts
├── 0020-valid-parentheses.ts
├── 0020-valid-parentheses.test.ts
└── ...
```

- Filename pattern: `<padded-id>-<kebab-title>`
- Each solution file: one-line problem URL comment, complexity comment, exported solution function
- Each test file: covers problem examples + edge cases (negatives, duplicates, no-pair, etc.)

## Progress

| # | Title | Difficulty | Pattern | Date |
|---|-------|-----------|---------|------|
| 1 | [Two Sum](https://leetcode.com/problems/two-sum/) | Easy | Hash map | 2026-05-19 |
| 20 | [Valid Parentheses](https://leetcode.com/problems/valid-parentheses/) | Easy | Stack | 2026-05-19 |
| 21 | [Merge Two Sorted Lists](https://leetcode.com/problems/merge-two-sorted-lists/) | Easy | Linked list / two pointers | 2026-05-19 |
| 121 | [Best Time to Buy and Sell Stock](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/) | Easy | Greedy / one-pass | 2026-05-19 |

## Pattern coverage target by 2026-06-01

Aiming for **25–30 problems** covering these high-frequency patterns before the
job-hunt resume deadline:

- Hash map (Two Sum, Group Anagrams, Top K Frequent)
- Stack (Valid Parentheses)
- Sliding window (Longest Substring Without Repeating Characters)
- Two pointers (Container With Most Water)
- DP base cases (Climbing Stairs, House Robber)
- Linked list (Reverse, Cycle Detection)
- Tree traversal (Invert, Validate BST)

Pattern variety beats raw count — every commit must close one named pattern
gap or strengthen an existing one.

## Rules I follow

- **No copying solutions.** Stuck after 25 min on easy / 40 min on medium → read editorial, close tab, re-solve from scratch next day.
- **No solutions without tests.** Every `.ts` has a `.test.ts` next to it.
- **Conventional Commits** in Traditional Chinese: `feat: add 0001 two-sum`.
- **No LeetCode hard.** Pattern coverage on easy + medium outranks rare-problem grind for code-screen rounds.
