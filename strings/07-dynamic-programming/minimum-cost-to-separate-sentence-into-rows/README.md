# Wrap Text with Least Squared Slack

**Difficulty:** Medium · **Source:** [LeetCode 2052](https://leetcode.com/problems/minimum-cost-to-separate-sentence-into-rows/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Break a sentence into rows of at most `k` characters. Every row but the last costs the square of its unused space.

## Example

```text
input:  "i love leetcode", 12
output: 36
```

## Approach

DP from the last word: try every number of words for the current row; a row that reaches the end is free.

## Complexity

- Time: O(n * k)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
