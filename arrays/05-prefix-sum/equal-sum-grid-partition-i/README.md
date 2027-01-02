# Equal Sum Grid Partition I

**Difficulty:** Medium · **Source:** [LeetCode 3546](https://leetcode.com/problems/equal-sum-grid-partition-i/)

## Problem

Can one straight cut split a grid into two equal sums?

## Example

```text
input:  [[1, 4], [2, 3]]
output: true
```

## Approach

Compare **running row and column sums** with half the total.

## Complexity

- Time: O(mn)
- Space: O(m + n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
