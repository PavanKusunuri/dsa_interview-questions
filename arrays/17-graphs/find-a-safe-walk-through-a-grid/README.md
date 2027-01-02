# Find a Safe Walk Through a Grid

**Difficulty:** Medium · **Source:** [LeetCode 3286](https://leetcode.com/problems/find-a-safe-walk-through-a-grid/)

## Problem

Can the far corner be reached before health runs out on unsafe cells?

## Example

```text
input:  [[0, 1, 0, 0, 0], [0, 1, 0, 1, 0], [0, 0, 0, 1, 0]], 1
output: true
```

## Approach

**0-1 BFS** for the fewest unsafe cells on any path.

## Complexity

- Time: O(mn)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
