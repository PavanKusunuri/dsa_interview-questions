# Find All Numbers Disappeared in an Array II

**Difficulty:** Medium · **Source:** [LeetCode 4031](https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array-ii/)

## Problem

Ranges of integers in `[lower, upper]` that are missing.

## Example

```text
input:  [3, 9, 7], 1, 12
output: [[1, 2], [4, 6], [8, 8], [10, 12]]
```

## Approach

**Walk the sorted values**, emitting the gap before each one.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
