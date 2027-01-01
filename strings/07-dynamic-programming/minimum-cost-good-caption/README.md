# Cheapest Caption with Runs of Three

**Difficulty:** Hard · **Source:** [LeetCode 3441](https://leetcode.com/problems/minimum-cost-good-caption/)

## Problem

Each unit shifts a letter by one. Make every run at least 3 long at minimum cost, returning the smallest such string.

## Example

```text
input:  "cdcd"
output: "cccc"
```

## Approach

DP from the back over `(position, current letter, run length capped at 3)`. A letter change is only allowed after a run of 3. Then rebuild forwards, always taking the **smallest letter that keeps the optimal cost**.

## Complexity

- Time: O(26 * n)
- Space: O(26 * n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
