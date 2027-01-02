# Minimum Size Subarray in Infinite Array

**Difficulty:** Medium · **Source:** [LeetCode 2875](https://leetcode.com/problems/minimum-size-subarray-in-infinite-array/)

## Problem

Shortest stretch of the endlessly repeated array summing to `target`.

## Example

```text
input:  [1, 2, 3], 5
output: 2
```

## Approach

Take whole copies first, then **slide a window over two copies** for the remainder.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
