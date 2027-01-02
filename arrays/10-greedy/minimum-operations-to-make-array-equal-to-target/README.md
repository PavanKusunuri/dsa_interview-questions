# Minimum Operations to Make Array Equal to Target

**Difficulty:** Hard · **Source:** [LeetCode 3229](https://leetcode.com/problems/minimum-operations-to-make-array-equal-to-target/)

## Problem

Fewest subarray increments or decrements to reach the target array.

## Example

```text
input:  [3, 5, 1, 2], [4, 6, 2, 4]
output: 2
```

## Approach

On the difference array, only **growth in magnitude with the same sign** needs new operations.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
