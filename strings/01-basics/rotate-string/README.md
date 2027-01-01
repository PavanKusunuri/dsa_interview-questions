# Rotate String

**Difficulty:** Easy · **Source:** [LeetCode 796](https://leetcode.com/problems/rotate-string/)

## Problem

Can `s` become `goal` by repeatedly moving its first character to the end?

## Example

```text
input:  "abcde", "cdeab"
output: true
```

## Approach

Every rotation of `s` appears as a substring of `s + s`. So check the lengths match and that `goal` occurs in `s + s`. With KMP for the search this is strictly linear.

## Complexity

- Time: O(n) average
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
