# Longest Binary Subsequence at Most K

**Difficulty:** Medium · **Source:** [LeetCode 2311](https://leetcode.com/problems/longest-binary-subsequence-less-than-or-equal-to-k/)

## Problem

Find the longest subsequence of a binary string whose value is at most `k`.

## Example

```text
input:  "1001010", 5
output: 5
```

## Approach

Keep every `0`. Add `1`s from the **right**, where they are worth least, while the value stays within `k`.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
