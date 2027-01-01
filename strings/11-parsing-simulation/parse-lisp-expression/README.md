# Parse Lisp Expression

**Difficulty:** Hard · **Source:** [LeetCode 736](https://leetcode.com/problems/parse-lisp-expression/)

## Problem

Evaluate expressions made of integers, variables, `add`, `mult` and `let` with lexical scoping.

## Example

```text
input:  "(let x 2 (mult x (let x 3 y 4 (add x y))))"
output: 14
```

## Approach

First parse into nested lists, then evaluate recursively. `let` copies the scope and assigns the pairs **in order**, so later values can use earlier names.

## Complexity

- Time: O(n * depth)
- Space: O(n * depth)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
