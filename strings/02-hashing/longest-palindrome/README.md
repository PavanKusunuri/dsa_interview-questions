# Longest Palindrome

**Difficulty:** Easy · **Source:** [LeetCode 409](https://leetcode.com/problems/longest-palindrome/)

## Problem

Return the length of the longest palindrome that can be **built** from the letters of `s`.

## Example

```text
input:  "abccccdd"
output: 7
```

## Approach

Every pair of equal letters can go on both sides. If any letter is left over, one of them can sit in the middle.

## Complexity

- Time: O(n)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
