# Minimum Operations to Form Subset Sum II

**Difficulty:** Hard · **Source:** [LeetCode 4041](https://leetcode.com/problems/minimum-operations-to-form-subset-sum-ii/)

## Problem

Fewest doublings or halvings so a subset reaches the sum (any order).

## Example

```text
input:  [10, 2], 13
output: 3
```

## Approach

**BFS** each element's reachable values, then knapsack over one choice per element.

## Complexity

- Time: O(n * R * S)
- Space: O(S)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
