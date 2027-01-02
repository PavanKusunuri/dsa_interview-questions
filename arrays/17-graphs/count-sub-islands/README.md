# Count Sub Islands

**Difficulty:** Medium · **Source:** [LeetCode 1905](https://leetcode.com/problems/count-sub-islands/)

## Problem

Count islands of the second grid that lie entirely on land in the first.

## Example

```text
input:  [[1, 1, 1, 0, 0], [0, 1, 1, 1, 1], [0, 0, 0, 0, 0], [1, 0, 0, 0, 0], [1, 1, 0, 1, 1]], [[1, 1, 1, 0, 0], [0, 0, 1, 1, 1], [0, 1, 0, 0, 0], [1, 0, 1, 1, 0], [0, 1, 0, 1, 0]]
output: 3
```

## Approach

Flood each island and check **every one of its cells** against the first grid.

## Complexity

- Time: O(mn)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
