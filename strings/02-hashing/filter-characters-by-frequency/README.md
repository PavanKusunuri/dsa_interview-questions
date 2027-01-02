# Keep Only Rare Characters

**Difficulty:** Easy · **Source:** [LeetCode 3662](https://leetcode.com/problems/filter-characters-by-frequency/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Keep, in order, the characters that occur fewer than `k` times in the whole string.

## Example

```text
input:  "aadbbcccca", 3
output: "dbb"
```

## Approach

Count first, then filter.

## Complexity

- Time: O(n)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
