# Maximize Score After N Operations

**Difficulty:** Hard · **Source:** [LeetCode 1799](https://leetcode.com/problems/maximize-score-after-n-operations/)

## Problem

Pair up numbers, scoring the pair number times the gcd. Maximise.

## Example

```text
input:  [1, 2]
output: 1
```

## Approach

Bitmask DP: the **number of used elements** tells which operation comes next.

## Complexity

- Time: O(2^(2n) n^2)
- Space: O(2^(2n))

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
