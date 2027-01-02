# Count Artifacts That Can Be Extracted

**Difficulty:** Medium · **Source:** [LeetCode 2201](https://leetcode.com/problems/count-artifacts-that-can-be-extracted/)

## Problem

Count buried artifacts whose cells have all been dug.

## Example

```text
input:  2, [[0, 0, 0, 0], [0, 1, 1, 1]], [[0, 0], [0, 1]]
output: 1
```

## Approach

Put dug cells in a **set** and test each artifact's few cells.

## Complexity

- Time: O(a + d)
- Space: O(d)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
