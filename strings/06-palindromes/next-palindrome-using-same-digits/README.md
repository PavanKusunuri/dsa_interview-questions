# Next Larger Palindrome from the Same Digits

**Difficulty:** Hard · **Source:** [LeetCode 1842](https://leetcode.com/problems/next-palindrome-using-same-digits/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Given a numeric palindrome, return the smallest larger palindrome using the same digits, or `""`.

## Example

```text
input:  "1221"
output: "2112"
```

## Approach

Only the left half is free: take its **next permutation** and mirror it.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
