# Maximum Length of Pair Chain

**Difficulty:** Medium · **Source:** [LeetCode 646](https://leetcode.com/problems/maximum-length-of-pair-chain/)

## Problem

Longest chain of pairs where each starts after the previous ends.

## Example

```text
input:  [[1, 2], [2, 3], [3, 4]]
output: 2
```

## Approach

Sort by end and **take every pair that fits**.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
