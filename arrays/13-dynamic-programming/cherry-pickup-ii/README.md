# Cherry Pickup II

**Difficulty:** Hard · **Source:** [LeetCode 1463](https://leetcode.com/problems/cherry-pickup-ii/)

## Problem

Two robots walk down a grid from the top corners. Most cherries collected together?

## Example

```text
input:  [[3, 1, 1], [2, 5, 1], [1, 5, 5], [2, 1, 1]]
output: 24
```

## Approach

Move both **one row at a time** and DP on the pair of columns.

## Complexity

- Time: O(rows * cols^2)
- Space: O(cols^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
