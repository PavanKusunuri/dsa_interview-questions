# Cheapest Rotate-and-Increment Palindrome

**Difficulty:** Medium · **Source:** [LeetCode 4021](https://leetcode.com/problems/minimum-operations-to-make-a-rotated-palindrome-i/)

## Problem

Each operation rotates the string left by one, or advances one letter (`z` wraps to `a`). Make a palindrome with the fewest operations.

## Example

```text
input:  "abc"
output: 2
```

## Approach

Try every rotation `r`, which costs `r`. Each mirrored pair then costs the shorter way round the alphabet, since either letter can be the one advanced.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
