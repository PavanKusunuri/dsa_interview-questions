# Minimum Path Sum

**Difficulty:** Medium · **Source:** [LeetCode 64](https://leetcode.com/problems/minimum-path-sum/)

## Problem

Cheapest right-and-down path from the top-left to the bottom-right.

## Example

```text
input:  [[1, 3, 1], [1, 5, 1], [4, 2, 1]]
output: 7
```

## Approach

Each cell costs itself plus the **cheaper of above and left**.

## Complexity

- Time: O(m n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
