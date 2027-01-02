# Longest Subsequence With Non-Zero Bitwise XOR

**Difficulty:** Medium · **Source:** [LeetCode 3702](https://leetcode.com/problems/longest-subsequence-with-non-zero-bitwise-xor/)

## Problem

Longest subsequence with a non-zero XOR.

## Example

```text
input:  [1, 2, 3]
output: 2
```

## Approach

Use everything if the total XOR is non-zero, else **drop one non-zero** element.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
