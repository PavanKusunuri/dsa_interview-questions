# Matching Ends within Query Ranges

**Difficulty:** Medium · **Source:** [LeetCode 2955](https://leetcode.com/problems/number-of-same-end-substrings/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

For each range, count the substrings that start and end with the same letter.

## Example

```text
input:  "abcaab", [[0, 0], [1, 4], [2, 5], [0, 5]]
output: [1, 5, 5, 10]
```

## Approach

With **prefix counts** per letter, a letter occurring `c` times in the range gives `c (c + 1) / 2`.

## Complexity

- Time: O(26 (n + q))
- Space: O(26 n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
