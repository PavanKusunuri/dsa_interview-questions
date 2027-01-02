# Rank Transform of an Array

**Difficulty:** Easy · **Source:** [LeetCode 1331](https://leetcode.com/problems/rank-transform-of-an-array/)

## Problem

Replace each value with its rank among distinct values.

## Example

```text
input:  [40, 10, 20, 30]
output: [4, 1, 2, 3]
```

## Approach

**Sort the distinct values** and map each to its position.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
