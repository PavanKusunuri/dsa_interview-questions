# Apply Operations to Make All Array Elements Equal to Zero

**Difficulty:** Medium · **Source:** [LeetCode 2772](https://leetcode.com/problems/apply-operations-to-make-all-array-elements-equal-to-zero/)

## Problem

Can decrementing windows of size `k` zero the whole array?

## Example

```text
input:  [2, 2, 3, 1, 1, 0], 3
output: true
```

## Approach

The leftmost positive value **forces** a window there; track active decrements with a difference array.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
