# Equal Rational Numbers

**Difficulty:** Hard · **Source:** [LeetCode 972](https://leetcode.com/problems/equal-rational-numbers/)

## Problem

Numbers may have a repeating part in brackets, such as `0.1(6)`. Are two of them equal?

## Example

```text
input:  "0.(52)", "0.5(25)"
output: true
```

## Approach

Convert each to an **exact fraction**. A repeating block `r` of length `k` after `f` fixed digits is `r / ((10^k - 1) * 10^f)`.

## Complexity

- Time: O(length)
- Space: O(length)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
