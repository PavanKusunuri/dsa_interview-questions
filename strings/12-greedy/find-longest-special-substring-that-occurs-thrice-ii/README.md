# Longest Special Substring Seen Thrice II

**Difficulty:** Medium · **Source:** [LeetCode 2982](https://leetcode.com/problems/find-longest-special-substring-that-occurs-thrice-ii/)

## Problem

The same question for strings of length up to 500,000.

## Example

```text
input:  "aaaa"
output: 2
```

## Approach

For each letter keep its **three longest runs** `a >= b >= c`. The best length is the largest of `a - 2` (one run), `min(a - 1, b)` (two runs) and `c` (three runs).

## Complexity

- Time: O(n)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
