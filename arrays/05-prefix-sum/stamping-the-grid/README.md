# Stamping the Grid

**Difficulty:** Hard · **Source:** [LeetCode 2132](https://leetcode.com/problems/stamping-the-grid/)

## Problem

Can fixed-size stamps cover every empty cell without touching filled ones?

## Example

```text
input:  [[1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]], 4, 3
output: true
```

## Approach

**Prefix sums** find every spot a stamp fits; a **difference array** marks the cells they cover.

## Complexity

- Time: O(mn)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
