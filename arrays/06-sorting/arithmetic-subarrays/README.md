# Arithmetic Subarrays

**Difficulty:** Medium · **Source:** [LeetCode 1630](https://leetcode.com/problems/arithmetic-subarrays/)

## Problem

For each range, can it be rearranged into an arithmetic sequence?

## Example

```text
input:  [4, 6, 5, 9, 3, 7], [0, 0, 2], [2, 3, 5]
output: [true, false, true]
```

## Approach

**Sort each range** and check the differences.

## Complexity

- Time: O(m n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
