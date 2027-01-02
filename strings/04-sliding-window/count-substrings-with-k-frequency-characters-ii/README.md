# Substrings with a Letter Appearing K Times

**Difficulty:** Hard · **Source:** [LeetCode 3329](https://leetcode.com/problems/count-substrings-with-k-frequency-characters-ii/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Count substrings in which at least one letter appears at least `k` times.

## Example

```text
input:  "abacb", 2
output: 4
```

## Approach

Shrink the window while the new letter reaches `k`. Every start **left of the window** then gives a valid substring ending here.

## Complexity

- Time: O(n)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
