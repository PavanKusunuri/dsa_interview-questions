# Multiply Strings

**Difficulty:** Medium · **Source:** [LeetCode 43](https://leetcode.com/problems/multiply-strings/)

## Problem

Multiply two large non-negative integers given as strings.

## Example

```text
input:  "2", "3"
output: "6"
```

## Approach

The product of digit `i` and digit `j` lands in positions `i + j` and `i + j + 1`. Accumulate into an array of size `n + m`, propagating carries, then strip leading zeros.

## Complexity

- Time: O(n * m)
- Space: O(n + m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
