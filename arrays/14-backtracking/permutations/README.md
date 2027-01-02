# Permutations

**Difficulty:** Medium · **Source:** [LeetCode 46](https://leetcode.com/problems/permutations/)

## Problem

All orderings of distinct numbers.

## Example

```text
input:  [1, 2, 3]
output: [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]]
```

## Approach

Backtracking: **choose any unused number** for the next position.

## Complexity

- Time: O(n * n!)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
