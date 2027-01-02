# Basic Calculator III

**Difficulty:** Hard · **Source:** [LeetCode 772](https://leetcode.com/problems/basic-calculator-iii/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Evaluate an expression with `+ - * /` **and** brackets. Division truncates toward zero.

## Example

```text
input:  "1+1"
output: 2
```

## Approach

Basic Calculator II plus recursion: when `(` appears, recursively evaluate up to the matching `)` and treat the result as a number. A shared iterator keeps the position.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
