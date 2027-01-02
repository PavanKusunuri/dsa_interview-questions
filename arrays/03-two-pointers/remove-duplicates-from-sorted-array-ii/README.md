# Remove Duplicates from Sorted Array II

**Difficulty:** Medium · **Source:** [LeetCode 80](https://leetcode.com/problems/remove-duplicates-from-sorted-array-ii/)

## Problem

Keep at most two copies of each value of a sorted array, in place, and return the new length.

## Example

```text
input:  [1, 1, 1, 2, 2, 3]
result: length 5, contents [1, 1, 2, 2, 3]
```

## Approach

Write a value only if it differs from the element **two places back** in the output.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
