# Largest Odd Number in String

**Difficulty:** Easy · **Source:** [LeetCode 1903](https://leetcode.com/problems/largest-odd-number-in-string/)

## Problem

Given a number as a string, return the largest odd number that is a substring of it, or `""`.

## Example

```text
input:  "52"
output: "5"
```

## Approach

A number is odd when its last digit is odd, and longer is larger. So return the prefix ending at the rightmost odd digit.

## Complexity

- Time: O(n)
- Space: O(1) beyond the result

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
