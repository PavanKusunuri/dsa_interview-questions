# Basic Calculator

**Difficulty:** Hard · **Source:** [LeetCode 224](https://leetcode.com/problems/basic-calculator/)

## Problem

Evaluate an expression with non-negative integers, `+`, `-`, brackets and spaces (no `eval`).

## Example

```text
input:  "1 + 1"
output: 2
```

## Approach

Only addition and subtraction, so each number just needs a sign. Keep a running total and sign. On `(`, push both and start a new sub-total; on `)`, apply the saved sign and add the saved total.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
