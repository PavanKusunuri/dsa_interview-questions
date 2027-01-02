# Maximum Number of Fish in a Grid

**Difficulty:** Medium · **Source:** [LeetCode 2658](https://leetcode.com/problems/maximum-number-of-fish-in-a-grid/)

## Problem

Most fish in one connected patch of water.

## Example

```text
input:  [[0, 2, 1, 0], [4, 0, 0, 3], [1, 0, 0, 4], [0, 3, 2, 0]]
output: 7
```

## Approach

**Flood fill** every water region and sum it.

## Complexity

- Time: O(mn)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
