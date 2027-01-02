# Toss Strange Coins

**Difficulty:** Medium · **Source:** [LeetCode 1230](https://leetcode.com/problems/toss-strange-coins/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Coin `i` lands heads with probability `prob[i]`. Toss all once and return the probability of exactly `target` heads.

## Example

```text
input:  [0.4], 1
output: 0.4
```

## Approach

DP over coins on the **number of heads**, updated from high to low.

## Complexity

- Time: O(n * target)
- Space: O(target)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
