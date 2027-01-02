# Maximum Number of Points From Grid Queries

**Difficulty:** Hard · **Source:** [LeetCode 2503](https://leetcode.com/problems/maximum-number-of-points-from-grid-queries/)

## Problem

How many cells can be reached for each threshold, starting at the corner.

## Example

```text
input:  [[1, 2, 3], [2, 5, 7], [3, 5, 1]], [5, 6, 2]
output: [5, 8, 1]
```

## Approach

Answer queries **from smallest to largest**, growing one region with a min-heap of its border.

## Complexity

- Time: O(mn log(mn) + k log k)
- Space: O(mn + k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
