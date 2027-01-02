# Find Nearest Point That Has the Same X or Y Coordinate

**Difficulty:** Easy · **Source:** [LeetCode 1779](https://leetcode.com/problems/find-nearest-point-that-has-the-same-x-or-y-coordinate/)

## Problem

Index of the closest point that shares a coordinate with you.

## Example

```text
input:  3, 4, [[1, 2], [3, 1], [2, 4], [2, 3], [4, 4]]
output: 2
```

## Approach

**Scan once**, keeping the best distance.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
