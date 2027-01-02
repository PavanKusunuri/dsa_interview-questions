# Limit Occurrences in Sorted Array

**Difficulty:** Easy · **Source:** [LeetCode 3940](https://leetcode.com/problems/limit-occurrences-in-sorted-array/)

## Problem

Keep at most `k` copies of each value in a sorted array.

## Example

```text
input:  [1, 1, 1, 2, 2, 3], 2
output: [1, 1, 2, 2, 3]
```

## Approach

Keep an element unless it **equals the one `k` places back** in the result.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
