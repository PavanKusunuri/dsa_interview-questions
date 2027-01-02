# Palindromic Subarray Sum

**Difficulty:** Hard · **Source:** [LeetCode 3985](https://leetcode.com/problems/palindromic-subarray-sum/)

## Problem

Largest sum of a palindromic subarray of positive numbers.

## Example

```text
input:  [10, 10]
output: 20
```

## Approach

**Manacher's algorithm** finds the widest palindrome at every centre; prefix sums score it.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
