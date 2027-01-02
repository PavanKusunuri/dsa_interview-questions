# Rearrange Array to Maximize Prefix Score

**Difficulty:** Medium · **Source:** [LeetCode 2587](https://leetcode.com/problems/rearrange-array-to-maximize-prefix-score/)

## Problem

Most positive prefix sums obtainable by reordering.

## Example

```text
input:  [2, -1, 0, 1, -3, 3, -3]
output: 6
```

## Approach

Place values from **largest to smallest** and count while the sum stays positive.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
