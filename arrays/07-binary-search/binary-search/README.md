# Binary Search

**Difficulty:** Easy · **Source:** [LeetCode 704](https://leetcode.com/problems/binary-search/)

## Problem

Classic binary search in a sorted array; -1 if absent.

## Example

```text
input:  [-1, 0, 3, 5, 9, 12], 9
output: 4
```

## Approach

Compare with the middle and **discard half** each step.

## Complexity

- Time: O(log n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
