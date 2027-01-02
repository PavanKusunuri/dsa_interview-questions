# Number of Subarrays That Match a Pattern I

**Difficulty:** Medium · **Source:** [LeetCode 3034](https://leetcode.com/problems/number-of-subarrays-that-match-a-pattern-i/)

## Problem

Count windows whose rises and falls match a pattern (small input).

## Example

```text
input:  [1, 2, 3, 4, 5, 6], [1, 1]
output: 4
```

## Approach

Turn neighbours into **-1, 0 or 1** and compare every window.

## Complexity

- Time: O(nm)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
