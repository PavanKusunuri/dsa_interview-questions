# Maximize Sum Of Array After K Negations

**Difficulty:** Easy · **Source:** [LeetCode 1005](https://leetcode.com/problems/maximize-sum-of-array-after-k-negations/)

## Problem

Largest sum after negating elements exactly `k` times.

## Example

```text
input:  [4, 2, 3], 1
output: 5
```

## Approach

Negate the most negative values first; if negations remain and their number is odd, **flip the smallest absolute value**.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
