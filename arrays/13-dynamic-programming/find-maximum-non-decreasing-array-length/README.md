# Find Maximum Non-decreasing Array Length

**Difficulty:** Hard · **Source:** [LeetCode 2945](https://leetcode.com/problems/find-maximum-non-decreasing-array-length/)

## Problem

Longest non-decreasing array obtainable by merging subarrays into their sums.

## Example

```text
input:  [5, 2, 2]
output: 1
```

## Approach

Keep for each prefix the **latest valid cut**; binary search the first prefix that may follow it.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
