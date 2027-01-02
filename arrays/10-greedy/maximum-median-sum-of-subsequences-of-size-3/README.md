# Maximum Median Sum of Subsequences of Size 3

**Difficulty:** Medium · **Source:** [LeetCode 3627](https://leetcode.com/problems/maximum-median-sum-of-subsequences-of-size-3/)

## Problem

Largest total of medians over groups of three.

## Example

```text
input:  [2, 1, 3, 2, 1, 3]
output: 5
```

## Approach

Sort descending and take **every second value** for `n / 3` groups.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
