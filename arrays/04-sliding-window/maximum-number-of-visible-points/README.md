# Maximum Number of Visible Points

**Difficulty:** Hard · **Source:** [LeetCode 1610](https://leetcode.com/problems/maximum-number-of-visible-points/)

## Problem

Most points visible within a viewing angle from one spot.

## Example

```text
input:  [[2, 1], [2, 2], [3, 3]], 90, [1, 1]
output: 3
```

## Approach

Convert to **polar angles**, duplicate them shifted by 360, and slide a window.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
