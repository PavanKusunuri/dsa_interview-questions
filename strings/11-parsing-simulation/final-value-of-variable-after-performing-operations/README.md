# Final Value After Increments and Decrements

**Difficulty:** Easy · **Source:** [LeetCode 2011](https://leetcode.com/problems/final-value-of-variable-after-performing-operations/)

## Problem

Each operation is `++X`, `X++`, `--X` or `X--`. Starting from 0, return the final value.

## Example

```text
input:  ["--X", "X++", "X++"]
output: 1
```

## Approach

The middle character is always `+` or `-`, which decides the change.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
