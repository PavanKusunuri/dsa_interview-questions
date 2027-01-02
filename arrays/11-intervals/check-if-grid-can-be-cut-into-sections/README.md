# Check if Grid can be Cut into Sections

**Difficulty:** Medium · **Source:** [LeetCode 3394](https://leetcode.com/problems/check-if-grid-can-be-cut-into-sections/)

## Problem

Can two parallel cuts separate the rectangles into three non-empty groups?

## Example

```text
input:  5, [[1, 0, 5, 2], [0, 2, 2, 4], [3, 2, 5, 3], [0, 4, 4, 5]]
output: true
```

## Approach

On either axis, **merge the intervals** and look for at least three separate blocks.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
