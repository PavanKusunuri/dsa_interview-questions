# Minimum Swaps to Group All 1's Together

**Difficulty:** Medium · **Source:** [LeetCode 1151](https://leetcode.com/problems/minimum-swaps-to-group-all-1s-together/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Return the fewest swaps that group all ones together in a binary array.

## Example

```text
input:  [1, 0, 1, 0, 1]
output: 1
```

## Approach

Slide a window as long as the number of ones; swaps equal its **fewest zeros**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
