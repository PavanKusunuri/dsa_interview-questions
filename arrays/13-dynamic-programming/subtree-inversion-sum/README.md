# Subtree Inversion Sum

**Difficulty:** Hard · **Source:** [LeetCode 3544](https://leetcode.com/problems/subtree-inversion-sum/)

## Problem

Largest tree sum after negating subtrees whose roots are at least `k` apart.

## Example

```text
input:  [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]], [4, -8, -6, 3, 7, -2, 5], 2
output: 27
```

## Approach

Tree DP by **distance to the last inversion**, keeping both the best and worst sum since negating swaps them.

## Complexity

- Time: O(nk)
- Space: O(nk)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
