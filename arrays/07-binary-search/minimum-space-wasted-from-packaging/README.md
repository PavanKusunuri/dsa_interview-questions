# Minimum Space Wasted From Packaging

**Difficulty:** Hard · **Source:** [LeetCode 1889](https://leetcode.com/problems/minimum-space-wasted-from-packaging/)

## Problem

Pick one box supplier to pack all packages with the least wasted space.

## Example

```text
input:  [2, 3, 5], [[4, 8], [2, 8]]
output: 6
```

## Approach

Sort the packages; for each supplier's box sizes **binary search how many packages each size takes**.

## Complexity

- Time: O((n + b) log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
