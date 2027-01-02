# Remove Duplicates from Sorted Array

**Difficulty:** Easy · **Source:** [LeetCode 26](https://leetcode.com/problems/remove-duplicates-from-sorted-array/)

## Problem

Remove duplicates from a sorted array in place and return the number of distinct values.

## Example

```text
input:  [1, 1, 2]
result: length 2, contents [1, 2]
```

## Approach

A **write pointer** advances only when the value read differs from the last one written.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
