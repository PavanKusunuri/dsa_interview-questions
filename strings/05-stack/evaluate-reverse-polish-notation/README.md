# Evaluate Reverse Polish Notation

**Difficulty:** Medium · **Source:** [LeetCode 150](https://leetcode.com/problems/evaluate-reverse-polish-notation/)

## Problem

Evaluate a postfix expression given as tokens. Division truncates toward zero.

## Example

```text
input:  ["2", "1", "+", "3", "*"]
output: 9
```

## Approach

Push numbers. An operator pops two (the **second** popped is the left operand), computes, and pushes the result.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
