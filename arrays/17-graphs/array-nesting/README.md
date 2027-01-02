# Array Nesting

**Difficulty:** Medium · **Source:** [LeetCode 565](https://leetcode.com/problems/array-nesting/)

## Problem

Longest chain obtained by repeatedly following `i -> nums[i]`.

## Example

```text
input:  [5, 4, 0, 3, 1, 6, 2]
output: 4
```

## Approach

A permutation splits into **disjoint cycles**; visit each once and keep the longest.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
