# Equal Sum Grid Partition II

**Difficulty:** Hard · **Source:** [LeetCode 3548](https://leetcode.com/problems/equal-sum-grid-partition-ii/)

## Problem

Equal split by one cut, allowing one cell to be dropped without disconnecting.

## Example

```text
input:  [[1, 4], [2, 3]]
output: true
```

## Approach

Make the first part the larger one in **all four orientations** and look for a removable cell equal to the difference.

## Complexity

- Time: O(mn)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
