# Maximum Element-Sum of a Complete Subset of Indices

**Difficulty:** Hard · **Source:** [LeetCode 2862](https://leetcode.com/problems/maximum-element-sum-of-a-complete-subset-of-indices/)

## Problem

Largest sum over indices whose pairwise products are all perfect squares.

## Example

```text
input:  [8, 7, 3, 5, 7, 2, 4, 9]
output: 16
```

## Approach

Such indices share a square-free part: sum each family **`k, 4k, 9k, ...`**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
