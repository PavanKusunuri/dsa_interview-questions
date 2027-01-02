# Minimum Array Sum

**Difficulty:** Medium · **Source:** [LeetCode 3366](https://leetcode.com/problems/minimum-array-sum/)

## Problem

Smallest array sum using limited halvings and subtractions of `k`.

## Example

```text
input:  [2, 8, 3, 19, 3], 3, 1, 1
output: 23
```

## Approach

DP over **how many of each operation are used**; per element try none, either, or both orders.

## Complexity

- Time: O(n * op1 * op2)
- Space: O(op1 * op2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
