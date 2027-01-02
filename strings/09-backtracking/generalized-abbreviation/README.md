# Generalized Abbreviation

**Difficulty:** Medium · **Source:** [LeetCode 320](https://leetcode.com/problems/generalized-abbreviation/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Return every abbreviation of a word, replacing any non-adjacent groups of letters with their lengths.

## Example

```text
input:  "word"
output: ["4", "3d", "2r1", "2rd", "1o2", "1o1d", "1or1", "1ord", "w3", "w2d", "w1r1", "w1rd", "wo2", "wo1d", "wor1", "word"]
```

## Approach

At each letter either abbreviate it (increase the pending count) or keep it (flush the count first).

## Complexity

- Time: O(n * 2^n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
