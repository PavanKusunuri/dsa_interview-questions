# Minimum Adjacent Swaps for K Consecutive Ones

**Difficulty:** Hard · **Source:** [LeetCode 1703](https://leetcode.com/problems/minimum-adjacent-swaps-for-k-consecutive-ones/)

## Problem

Fewest adjacent swaps to bring `k` ones together.

## Example

```text
input:  [1, 0, 0, 1, 0, 1], 2
output: 1
```

## Approach

Replace each one's position by `position - index`; then gather at the **median**, using prefix sums over each window.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
