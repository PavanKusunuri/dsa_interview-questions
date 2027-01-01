# Infix to Postfix (Shunting Yard)

**Difficulty:** Medium · **Source:** Classic interview question

## Problem

Convert an infix expression with single-character operands, `+ - * / ^` and brackets into postfix.

## Example

```text
input:  "a+b*(c^d-e)^(f+g*h)-i"
output: "abcd^e-fgh*+^*+i-"
```

## Approach

**Shunting-yard:** operands go straight to the output. Before pushing an operator, pop operators of higher precedence (or equal, when left-associative; `^` is right-associative). Brackets act as barriers.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
