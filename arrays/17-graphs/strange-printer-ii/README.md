# Strange Printer II

**Difficulty:** Hard · **Source:** [LeetCode 1591](https://leetcode.com/problems/strange-printer-ii/)

## Problem

Can the grid be produced by stamping one solid rectangle per colour?

## Example

```text
input:  [[1, 1, 1, 1], [1, 2, 2, 1], [1, 2, 2, 1], [1, 1, 1, 1]]
output: true
```

## Approach

Colour B inside colour A's **bounding box** must be printed after A. Possible exactly when those dependencies have no cycle.

## Complexity

- Time: O(c * mn)
- Space: O(c^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
