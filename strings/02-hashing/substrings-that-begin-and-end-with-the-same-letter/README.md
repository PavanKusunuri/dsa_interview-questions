# Substrings with Matching Ends

**Difficulty:** Medium · **Source:** [LeetCode 2083](https://leetcode.com/problems/substrings-that-begin-and-end-with-the-same-letter/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Count substrings whose first and last characters are equal.

## Example

```text
input:  "abcba"
output: 7
```

## Approach

Each new letter pairs with every earlier copy of itself, plus itself.

## Complexity

- Time: O(n)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
