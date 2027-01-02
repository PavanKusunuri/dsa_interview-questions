# Find the Maximum Length of a Good Subsequence II

**Difficulty:** Hard · **Source:** [LeetCode 3177](https://leetcode.com/problems/find-the-maximum-length-of-a-good-subsequence-ii/)

## Problem

Longest subsequence with at most `k` unequal neighbours (large input).

## Example

```text
input:  [1, 2, 1, 1, 3], 2
output: 4
```

## Approach

Same DP in **O(nk)**: per change count keep the best overall and the best per last value.

## Complexity

- Time: O(nk)
- Space: O(nk)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
