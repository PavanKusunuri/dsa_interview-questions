# Smallest Palindromic Rearrangement I

**Difficulty:** Medium · **Source:** [LeetCode 3517](https://leetcode.com/problems/smallest-palindromic-rearrangement-i/)

## Problem

`s` is a palindrome. Return its smallest palindromic rearrangement.

## Example

```text
input:  "z"
output: "z"
```

## Approach

Sort the left half and mirror it around the middle character.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
