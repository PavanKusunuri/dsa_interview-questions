# Most Non-Overlapping Palindromes of Length K+

**Difficulty:** Hard · **Source:** [LeetCode 2472](https://leetcode.com/problems/maximum-number-of-non-overlapping-palindrome-substrings/)

## Problem

Pick as many non-overlapping palindromic substrings of length at least `k` as possible.

## Example

```text
input:  "abaccdbbd", 3
output: 2
```

## Approach

A longer palindrome contains one of length `k` or `k + 1` at its centre, so greedily take the **earliest ending** one of those two lengths.

## Complexity

- Time: O(n * k)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
