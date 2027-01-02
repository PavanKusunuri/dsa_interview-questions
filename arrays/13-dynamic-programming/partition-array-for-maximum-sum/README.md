# Partition Array for Maximum Sum

**Difficulty:** Medium · **Source:** [LeetCode 1043](https://leetcode.com/problems/partition-array-for-maximum-sum/)

## Problem

Partition into blocks of at most `k`, replacing each block by its maximum. Maximise the sum.

## Example

```text
input:  [1, 15, 7, 9, 2, 5, 10], 3
output: 84
```

## Approach

DP on prefixes, **trying every length of the last block**.

## Complexity

- Time: O(nk)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
