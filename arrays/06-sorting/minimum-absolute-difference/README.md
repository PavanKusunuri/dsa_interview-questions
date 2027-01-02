# Minimum Absolute Difference

**Difficulty:** Easy · **Source:** [LeetCode 1200](https://leetcode.com/problems/minimum-absolute-difference/)

## Problem

All pairs with the smallest absolute difference.

## Example

```text
input:  [4, 2, 1, 3]
output: [[1, 2], [2, 3], [3, 4]]
```

## Approach

After sorting, only **neighbours** can achieve it.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
