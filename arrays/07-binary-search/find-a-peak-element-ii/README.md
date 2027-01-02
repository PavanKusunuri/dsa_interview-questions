# Find a Peak Element II

**Difficulty:** Medium · **Source:** [LeetCode 1901](https://leetcode.com/problems/find-a-peak-element-ii/)

## Problem

Find any cell larger than all its neighbours, faster than scanning.

## Example

```text
input:  [[1, 4], [3, 2]]
output: [0, 1]   (other answers may also be valid)
```

## Approach

Binary search on rows: take the **maximum of the middle row** and move toward a larger neighbour below or above.

## Complexity

- Time: O(n log m)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
