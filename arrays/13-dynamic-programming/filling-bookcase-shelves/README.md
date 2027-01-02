# Filling Bookcase Shelves

**Difficulty:** Medium · **Source:** [LeetCode 1105](https://leetcode.com/problems/filling-bookcase-shelves/)

## Problem

Place books on shelves in order to minimise the total height.

## Example

```text
input:  [[1, 1], [2, 3], [2, 3], [1, 1], [1, 1], [1, 1], [1, 2]], 4
output: 6
```

## Approach

DP on prefixes: try every group of books that can form the **last shelf**.

## Complexity

- Time: O(n * width)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
