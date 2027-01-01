# Parsing a Boolean Expression

**Difficulty:** Hard · **Source:** [LeetCode 1106](https://leetcode.com/problems/parsing-a-boolean-expression/)

## Problem

Evaluate expressions built from `t`, `f`, `!(e)`, `&(e,...)` and `|(e,...)`.

## Example

```text
input:  "&(|(f))"
output: false
```

## Approach

Push everything except `,` and `)`. On `)`, pop values back to `(`, then apply the operator beneath it and push the result.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
