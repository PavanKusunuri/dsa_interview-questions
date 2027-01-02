# Minimum Cost to Split an Array

**Difficulty:** Hard · **Source:** [LeetCode 2547](https://leetcode.com/problems/minimum-cost-to-split-an-array/)

## Problem

Cheapest split, paying `k` per part plus its count of repeated elements.

## Example

```text
input:  [1, 2, 1, 2, 1, 3, 3], 2
output: 8
```

## Approach

DP over split points, **updating the repeated count** as the last part grows.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
