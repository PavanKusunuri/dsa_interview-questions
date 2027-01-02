# Number of Perfect Pairs

**Difficulty:** Medium · **Source:** [LeetCode 3649](https://leetcode.com/problems/number-of-perfect-pairs/)

## Problem

Count pairs satisfying the sum and difference magnitude conditions.

## Example

```text
input:  [0, 1, 2, 3]
output: 2
```

## Approach

With absolute values `x <= y`, the conditions reduce to **`y <= 2x`**.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
