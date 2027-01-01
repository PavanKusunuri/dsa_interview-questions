# Remove Palindromic Subsequences

**Difficulty:** Easy · **Source:** [LeetCode 1332](https://leetcode.com/problems/remove-palindromic-subsequences/)

## Problem

`s` has only `a` and `b`. Find the fewest steps to empty it, removing one palindromic **subsequence** per step.

## Example

```text
input:  "ababa"
output: 1
```

## Approach

A trick question: all `a`s form a palindrome, as do all `b`s. So the answer is 1 if `s` is a palindrome, else 2.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
