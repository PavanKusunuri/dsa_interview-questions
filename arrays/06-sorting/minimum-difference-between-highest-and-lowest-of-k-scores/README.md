# Minimum Difference Between Highest and Lowest of K Scores

**Difficulty:** Easy · **Source:** [LeetCode 1984](https://leetcode.com/problems/minimum-difference-between-highest-and-lowest-of-k-scores/)

## Problem

Smallest spread among any `k` scores.

## Example

```text
input:  [90], 1
output: 0
```

## Approach

In sorted order the best group is **`k` consecutive values**.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
