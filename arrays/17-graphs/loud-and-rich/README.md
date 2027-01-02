# Loud and Rich

**Difficulty:** Medium · **Source:** [LeetCode 851](https://leetcode.com/problems/loud-and-rich/)

## Problem

For each person, the quietest among everyone at least as rich.

## Example

```text
input:  [[1, 0], [2, 1], [3, 1], [3, 7], [4, 3], [5, 3], [6, 3]], [3, 2, 5, 4, 6, 1, 7, 0]
output: [5, 5, 2, 5, 4, 5, 6, 7]
```

## Approach

**DFS up the "richer than" graph** with memoisation.

## Complexity

- Time: O(n + e)
- Space: O(n + e)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
