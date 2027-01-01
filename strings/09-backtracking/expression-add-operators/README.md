# Expression Add Operators

**Difficulty:** Hard · **Source:** [LeetCode 282](https://leetcode.com/problems/expression-add-operators/)

## Problem

Insert `+`, `-` or `*` between digits so the expression equals `target`.

## Example

```text
input:  "123", 6
output: ["1+2+3", "1*2*3"]
```

## Approach

Backtrack over the next operand. Track the running value and the **last term**: for `*`, undo the last term and add `last * operand`, which respects precedence. Operands may not have leading zeros.

## Complexity

- Time: O(n * 4^n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
