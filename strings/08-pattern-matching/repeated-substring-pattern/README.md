# Repeated Substring Pattern

**Difficulty:** Easy · **Source:** [LeetCode 459](https://leetcode.com/problems/repeated-substring-pattern/)

## Problem

Is `s` made of one substring repeated two or more times?

## Example

```text
input:  "abab"
output: true
```

## Approach

If `s` is periodic, it appears inside `s + s` at a shift other than 0 or `n`. Removing the first and last characters of `s + s` rules out those two trivial matches.

## Complexity

- Time: O(n) with a linear search
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
