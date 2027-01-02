# Find the Longest Equal Subarray

**Difficulty:** Medium · **Source:** [LeetCode 2831](https://leetcode.com/problems/find-the-longest-equal-subarray/)

## Problem

Longest run of one value after deleting at most `k` elements.

## Example

```text
input:  [1, 3, 2, 3, 1, 3], 3
output: 3
```

## Approach

For each value, **slide over its positions** while the elements between them number at most `k`.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
