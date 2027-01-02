# Substrings without abc as a Subsequence

**Difficulty:** Medium · **Source:** [LeetCode 4104](https://leetcode.com/problems/count-valid-substrings-ii/)

## Problem

Count substrings that do not contain `a`, `b`, `c` in that order, not necessarily next to each other.

## Example

```text
input:  "abac"
output: 9
```

## Approach

Track the **latest start** of an `a`, of an `ab` subsequence and of an `abc` subsequence. Substrings ending here are valid only if they start after the last of these.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
