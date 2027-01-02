# Find All Good Indices

**Difficulty:** Medium · **Source:** [LeetCode 2420](https://leetcode.com/problems/find-all-good-indices/)

## Problem

Indices with `k` non-increasing elements before and `k` non-decreasing after.

## Example

```text
input:  [2, 1, 1, 1, 3, 4, 1], 2
output: [2, 3]
```

## Approach

Precompute **run lengths from the right** and carry the run from the left.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
