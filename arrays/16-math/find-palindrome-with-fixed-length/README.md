# Find Palindrome With Fixed Length

**Difficulty:** Medium · **Source:** [LeetCode 2217](https://leetcode.com/problems/find-palindrome-with-fixed-length/)

## Problem

The `q`-th smallest palindrome of a given length, for each query.

## Example

```text
input:  [1, 2, 3, 4, 5, 90], 3
output: [101, 111, 121, 131, 141, 999]
```

## Approach

A palindrome is fixed by its **first half**, which is just the `q`-th number of that many digits.

## Complexity

- Time: O(q * length)
- Space: O(1) besides the output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
