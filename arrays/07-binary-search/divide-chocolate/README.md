# Divide Chocolate

**Difficulty:** Hard · **Source:** [LeetCode 1231](https://leetcode.com/problems/divide-chocolate/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Cut a chocolate bar into `k + 1` contiguous pieces; you get the least sweet one. Return the best you can get.

## Example

```text
input:  [1, 2, 3, 4, 5, 6, 7, 8, 9], 5
output: 6
```

## Approach

**Binary search the minimum**: greedily count how many pieces reach it.

## Complexity

- Time: O(n log S)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
