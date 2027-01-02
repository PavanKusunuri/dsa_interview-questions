# Minimum Time to Activate String

**Difficulty:** Medium · **Source:** [LeetCode 3639](https://leetcode.com/problems/minimum-time-to-activate-string/)

## Problem

Earliest time at which enough substrings contain a star.

## Example

```text
input:  "abc", [1, 0, 2], 2
output: 0
```

## Approach

**Binary search the time**; count substrings without a star from the gaps.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
