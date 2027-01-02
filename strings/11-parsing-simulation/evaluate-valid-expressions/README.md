# Evaluate Nested Function Calls

**Difficulty:** Hard · **Source:** [LeetCode 3749](https://leetcode.com/problems/evaluate-valid-expressions/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Evaluate an expression built from integers and `add`, `sub`, `mul`, `div` calls, dividing toward zero.

## Example

```text
input:  "add(2,3)"
output: 5
```

## Approach

**Recursive descent:** read either a number, or a name followed by two arguments.

## Complexity

- Time: O(n)
- Space: O(depth)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
