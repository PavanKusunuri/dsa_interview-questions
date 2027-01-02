# Minimum Number of Operations to Make Arrays Similar

**Difficulty:** Hard · **Source:** [LeetCode 2449](https://leetcode.com/problems/minimum-number-of-operations-to-make-arrays-similar/)

## Problem

Fewest `+2 / -2` moves to turn one multiset into another.

## Example

```text
input:  [8, 12, 6], [2, 14, 10]
output: 2
```

## Approach

Parity never changes: **match sorted odds with odds and evens with evens**. Each move fixes a total difference of 4.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
