# Maximum Valid Split Positions I

**Difficulty:** Medium · **Source:** [LeetCode 4035](https://leetcode.com/problems/maximum-valid-split-positions-i/)

## Problem

Most equal-GCD split points after removing at most one element (small input).

## Example

```text
input:  [10, 30, 15, 10]
output: 2
```

## Approach

A split works when both sides already have the **total GCD**; try every removal.

## Complexity

- Time: O(n^2 log V)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
