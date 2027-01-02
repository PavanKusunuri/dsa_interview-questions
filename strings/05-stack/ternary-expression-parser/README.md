# Ternary Expression Parser

**Difficulty:** Medium · **Source:** [LeetCode 439](https://leetcode.com/problems/ternary-expression-parser/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Evaluate nested ternaries like `T?2:F?3:4`, where operands are single characters.

## Example

```text
input:  "T?2:3"
output: "2"
```

## Approach

Ternaries are right-associative, so scan **from the right**. When the next character on the left is a condition (the stack top is `?`), pick one of the two values and push it back.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
