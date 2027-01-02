# Minimum Array Length After Pair Removals

**Difficulty:** Medium · **Source:** [LeetCode 2856](https://leetcode.com/problems/minimum-array-length-after-pair-removals/)

## Problem

Smallest length after repeatedly removing pairs of different values.

## Example

```text
input:  [1, 2, 3, 4]
output: 0
```

## Approach

Only a **value filling more than half** can be left over; otherwise only parity remains.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
