# Double Modular Exponentiation

**Difficulty:** Medium · **Source:** [LeetCode 2961](https://leetcode.com/problems/double-modular-exponentiation/)

## Problem

Indices satisfying a nested modular power formula.

## Example

```text
input:  [[2, 3, 3, 10], [3, 3, 3, 1], [6, 1, 1, 4]], 2
output: [0, 2]
```

## Approach

Use **modular exponentiation** twice.

## Complexity

- Time: O(n log max)
- Space: O(1) besides the output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
