# Maximum Sum Queries

**Difficulty:** Hard · **Source:** [LeetCode 2736](https://leetcode.com/problems/maximum-sum-queries/)

## Problem

For each query, the largest pair sum with both values above given minimums.

## Example

```text
input:  [4, 3, 1, 2], [2, 4, 9, 5], [[4, 1], [1, 3], [2, 5]]
output: [6, 10, 7]
```

## Approach

Answer queries by descending `x`, keeping a **monotonic stack** of (second value, sum) and binary searching it.

## Complexity

- Time: O((n + q) log n)
- Space: O(n + q)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
