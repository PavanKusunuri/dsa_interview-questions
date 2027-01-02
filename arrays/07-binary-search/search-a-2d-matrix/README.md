# Search a 2D Matrix

**Difficulty:** Medium · **Source:** [LeetCode 74](https://leetcode.com/problems/search-a-2d-matrix/)

## Problem

Search a matrix whose rows, read in order, form one sorted list.

## Example

```text
input:  [[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], 3
output: true
```

## Approach

**Binary search on the flattened index**, converting it back with divide and remainder.

## Complexity

- Time: O(log mn)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
