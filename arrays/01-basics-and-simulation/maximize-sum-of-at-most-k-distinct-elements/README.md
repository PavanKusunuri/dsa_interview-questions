# Maximize Sum of At Most K Distinct Elements

**Difficulty:** Easy · **Source:** [LeetCode 3684](https://leetcode.com/problems/maximize-sum-of-at-most-k-distinct-elements/)

## Problem

Largest sum of at most `k` distinct values.

## Example

```text
input:  [84, 93, 100, 77, 90], 3
output: [100, 93, 90]
```

## Approach

**Sort the distinct values** descending and take `k`.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
