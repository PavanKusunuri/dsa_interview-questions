# Maximum Area of Two Non-Overlapping Square Submatrices

**Difficulty:** Medium · **Source:** [LeetCode 4016](https://leetcode.com/problems/maximum-area-of-two-non-overlapping-square-submatrices/)

## Problem

Largest area for two non-overlapping squares of ones.

## Example

```text
input:  [[1, 1, 1, 0], [1, 1, 1, 1], [0, 0, 1, 1]]
output: 4
```

## Approach

**Binary search the side**: two fit iff valid corners are at least that far apart in rows or columns.

## Complexity

- Time: O(mn log)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
