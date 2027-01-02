# Zigzag Grid Traversal With Skip

**Difficulty:** Easy · **Source:** [LeetCode 3417](https://leetcode.com/problems/zigzag-grid-traversal-with-skip/)

## Problem

Read a grid in zigzag row order, keeping every other cell.

## Example

```text
input:  [[1, 2], [3, 4]]
output: [1, 4]
```

## Approach

**Flatten** with every second row reversed, then take alternate values.

## Complexity

- Time: O(mn)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
