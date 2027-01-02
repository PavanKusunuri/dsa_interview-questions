# H-Index II

**Difficulty:** Medium · **Source:** [LeetCode 275](https://leetcode.com/problems/h-index-ii/)

## Problem

h-index from citation counts sorted ascending, in logarithmic time.

## Example

```text
input:  [0, 1, 3, 5, 6]
output: 3
```

## Approach

**Binary search** for the first paper whose citations reach the number of papers from there on.

## Complexity

- Time: O(log n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
