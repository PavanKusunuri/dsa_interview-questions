# Permutations III

**Difficulty:** Medium · **Source:** [LeetCode 3437](https://leetcode.com/problems/permutations-iii/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Return, in lexicographic order, every permutation of `1..n` in which neighbours alternate between odd and even.

## Example

```text
input:  2
output: [[1, 2], [2, 1]]
```

## Approach

**Backtrack**, only placing a number whose parity differs from the previous one.

## Complexity

- Time: O(n * answers)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
