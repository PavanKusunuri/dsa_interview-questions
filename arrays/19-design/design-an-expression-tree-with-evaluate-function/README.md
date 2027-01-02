# Design an Expression Tree With Evaluate Function

**Difficulty:** Medium · **Source:** [LeetCode 1628](https://leetcode.com/problems/design-an-expression-tree-with-evaluate-function/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Design an expression tree built from postfix tokens whose nodes can `evaluate()` themselves. (The tests evaluate the built tree.)

## Example

```text
input:  ["3", "4", "+", "2", "*", "7", "/"]
output: 2
```

## Approach

**Build with a stack**; one node class per kind keeps evaluation open to new operators.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
