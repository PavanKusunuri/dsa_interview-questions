# Redundant Brackets

**Difficulty:** Medium · **Source:** Classic interview question

## Problem

Does a valid arithmetic expression contain a pair of brackets that has no operator of its own inside?

## Example

```text
input:  "((a+b))"
output: true
```

## Approach

Push everything. On `)`, pop back to `(` and note whether any operator was popped. If none, that pair was redundant.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
