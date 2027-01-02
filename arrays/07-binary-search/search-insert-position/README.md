# Search Insert Position

**Difficulty:** Easy · **Source:** [LeetCode 35](https://leetcode.com/problems/search-insert-position/)

## Problem

Index of `target` in a sorted array, or where it would be inserted.

## Example

```text
input:  [1, 3, 5, 6], 5
output: 2
```

## Approach

This is exactly the **lower bound**: the first index whose value is at least `target`.

## Complexity

- Time: O(log n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
