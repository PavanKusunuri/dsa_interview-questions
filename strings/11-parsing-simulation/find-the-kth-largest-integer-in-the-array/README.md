# K-th Largest Integer String

**Difficulty:** Medium · **Source:** [LeetCode 1985](https://leetcode.com/problems/find-the-kth-largest-integer-in-the-array/)

## Problem

Numbers are given as strings without leading zeros. Return the `k`-th largest.

## Example

```text
input:  ["3", "6", "7", "10"], 4
output: "3"
```

## Approach

Order by **length first**, then text; that matches numeric order without conversion.

## Complexity

- Time: O(n log n * L)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
