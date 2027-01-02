# Compute Decimal Representation

**Difficulty:** Easy · **Source:** [LeetCode 3697](https://leetcode.com/problems/compute-decimal-representation/)

## Problem

Split a number into its place-value parts.

## Example

```text
input:  537
output: [500, 30, 7]
```

## Approach

Take each **non-zero digit times its power of ten**, highest first.

## Complexity

- Time: O(log n)
- Space: O(log n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
