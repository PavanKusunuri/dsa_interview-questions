# Max Area of Island

**Difficulty:** Medium · **Source:** [LeetCode 695](https://leetcode.com/problems/max-area-of-island/)

## Problem

Area of the largest island.

## Example

```text
input:  [[0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0], [0, 1, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0], [0, 1, 0, 0, 1, 1, 0, 0, 1, 0, 1,...
output: 6
```

## Approach

DFS each island, **sinking cells** as they are counted.

## Complexity

- Time: O(m n)
- Space: O(m n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
