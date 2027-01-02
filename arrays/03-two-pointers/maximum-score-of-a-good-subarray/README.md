# Maximum Score of a Good Subarray

**Difficulty:** Hard · **Source:** [LeetCode 1793](https://leetcode.com/problems/maximum-score-of-a-good-subarray/)

## Problem

Best `minimum * length` over subarrays that contain index `k`.

## Example

```text
input:  [1, 4, 3, 7, 4, 5], 3
output: 15
```

## Approach

Grow outwards from `k`, always **toward the larger neighbour**, so the minimum drops as slowly as possible.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
