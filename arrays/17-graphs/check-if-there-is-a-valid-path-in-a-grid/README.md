# Check if There is a Valid Path in a Grid

**Difficulty:** Medium · **Source:** [LeetCode 1391](https://leetcode.com/problems/check-if-there-is-a-valid-path-in-a-grid/)

## Problem

Do the street pieces connect the top-left cell to the bottom-right?

## Example

```text
input:  [[2, 4, 3], [6, 5, 2]]
output: true
```

## Approach

DFS, moving only when the **neighbour's street opens back** toward you.

## Complexity

- Time: O(mn)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
