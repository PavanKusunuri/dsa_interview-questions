# Minimum Operations to Make Elements Within K Subarrays Equal

**Difficulty:** Hard · **Source:** [LeetCode 3505](https://leetcode.com/problems/minimum-operations-to-make-elements-within-k-subarrays-equal/)

## Problem

Fewest unit changes to obtain `k` disjoint constant blocks of size `x`.

## Example

```text
input:  [5, -2, 1, 3, 7, 3, 6, 4, -1], 3, 2
output: 8
```

## Approach

Each window's cost is its distance to the **sliding median** (two heaps), then a DP picks `k` windows.

## Complexity

- Time: O(n log n + nk)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
