# Select Cells in Grid With Maximum Score

**Difficulty:** Hard · **Source:** [LeetCode 3276](https://leetcode.com/problems/select-cells-in-grid-with-maximum-score/)

## Problem

Best sum picking at most one cell per row with all values different.

## Example

```text
input:  [[1, 2, 3], [4, 3, 2], [1, 1, 1]]
output: 8
```

## Approach

Go **value by value** with a bitmask of used rows, so no value repeats.

## Complexity

- Time: O(V * 2^m * m)
- Space: O(2^m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
