# Maximum Subarray Sum After at Most K Swaps

**Difficulty:** Hard · **Source:** [LeetCode 3962](https://leetcode.com/problems/maximum-subarray-sum-after-at-most-k-swaps/)

## Problem

Largest subarray sum after at most `k` swaps.

## Example

```text
input:  [1, -1, 0, 2], 1
output: 3
```

## Approach

For each window swap its **`k` smallest with the `k` largest outside**, found by Fenwick descent; if the last pair gains nothing, the best is the top values.

## Complexity

- Time: O(n^2 log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
