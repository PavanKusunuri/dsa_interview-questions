# Expression Tree from Infix Text

**Difficulty:** Hard · **Source:** [LeetCode 1597](https://leetcode.com/problems/build-binary-expression-tree-from-infix-expression/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Build the tree for an expression of single digits, `+ - * /` and brackets. The result here is printed in postfix order.

## Example

```text
input:  "3*4-2*5"
output: "34*25*-"
```

## Approach

The shunting-yard method: one stack of **nodes**, one of **operators**. Before pushing an operator, combine those of equal or higher priority.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
