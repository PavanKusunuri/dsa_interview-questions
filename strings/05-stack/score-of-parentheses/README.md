# Score of Parentheses

**Difficulty:** Medium · **Source:** [LeetCode 856](https://leetcode.com/problems/score-of-parentheses/)

## Problem

`()` scores 1, `AB` scores A+B, and `(A)` scores 2A. Score a balanced string.

## Example

```text
input:  "()"
output: 1
```

## Approach

Every `()` pair contributes `2^depth`, where depth is how many brackets surround it. Sum those contributions.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
