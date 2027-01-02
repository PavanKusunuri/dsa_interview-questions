# Number of Subarrays That Match a Pattern II

**Difficulty:** Hard · **Source:** [LeetCode 3036](https://leetcode.com/problems/number-of-subarrays-that-match-a-pattern-ii/)

## Problem

Count windows whose rises and falls match a pattern (large input).

## Example

```text
input:  [1, 2, 3, 4, 5, 6], [1, 1]
output: 4
```

## Approach

Turn neighbours into **-1, 0 or 1**, then search for the pattern with **KMP**.

## Complexity

- Time: O(n + m)
- Space: O(n + m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
