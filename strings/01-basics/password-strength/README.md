# Password Strength Score

**Difficulty:** Medium · **Source:** [LeetCode 3941](https://leetcode.com/problems/password-strength/)

## Problem

Each distinct character scores once: lower case 1, upper case 2, digit 3, and `!@#$` 5.

## Example

```text
input:  "aA1!"
output: 11
```

## Approach

Take the **set** of characters and add the score of each class.

## Complexity

- Time: O(n)
- Space: O(1), at most 66 distinct characters

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
