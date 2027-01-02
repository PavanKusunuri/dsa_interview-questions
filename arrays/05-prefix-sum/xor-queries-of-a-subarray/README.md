# XOR Queries of a Subarray

**Difficulty:** Medium · **Source:** [LeetCode 1310](https://leetcode.com/problems/xor-queries-of-a-subarray/)

## Problem

XOR of each queried range.

## Example

```text
input:  [1, 3, 4, 8], [[0, 1], [1, 2], [0, 3], [3, 3]]
output: [2, 7, 14, 8]
```

## Approach

**Prefix XOR:** a range is the XOR of two prefixes.

## Complexity

- Time: O(n + q)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
