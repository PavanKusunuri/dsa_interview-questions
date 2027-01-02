# Find the Grid of Region Average

**Difficulty:** Medium · **Source:** [LeetCode 3030](https://leetcode.com/problems/find-the-grid-of-region-average/)

## Problem

Average each pixel over the smooth 3x3 regions that contain it.

## Example

```text
input:  [[5, 6, 7, 10], [8, 9, 10, 10], [11, 12, 13, 10]], 3
output: [[9, 9, 9, 9], [9, 9, 9, 9], [9, 9, 9, 9]]
```

## Approach

**Test every 3x3 block** and add its average to all nine cells.

## Complexity

- Time: O(mn)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
