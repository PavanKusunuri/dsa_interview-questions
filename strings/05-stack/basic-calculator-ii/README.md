# Basic Calculator II

**Difficulty:** Medium · **Source:** [LeetCode 227](https://leetcode.com/problems/basic-calculator-ii/)

## Problem

Evaluate an expression with `+ - * /` and non-negative integers, without brackets. Division truncates toward zero.

## Example

```text
input:  "3+2*2"
output: 7
```

## Approach

Apply each operator when the **next** operator (or the end) is reached. `+`/`-` push a signed term; `*`//`/` combine with the top term immediately, which gives them precedence. Sum the stack.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
