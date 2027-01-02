# Bag of Tokens

**Difficulty:** Medium · **Source:** [LeetCode 948](https://leetcode.com/problems/bag-of-tokens/)

## Problem

Maximise score by buying points with power or selling a point for power.

## Example

```text
input:  [100], 50
output: 0
```

## Approach

Sort; **buy with the cheapest** tokens and, when stuck, sell a point for the most expensive.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
