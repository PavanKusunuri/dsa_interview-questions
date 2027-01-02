# Kth Smallest Amount With Single Denomination Combination

**Difficulty:** Hard · **Source:** [LeetCode 3116](https://leetcode.com/problems/kth-smallest-amount-with-single-denomination-combination/)

## Problem

The `k`-th smallest amount payable with a single kind of coin.

## Example

```text
input:  [3, 6, 9], 3
output: 9
```

## Approach

**Binary search the amount**, counting multiples by inclusion-exclusion over coin subsets.

## Complexity

- Time: O(2^n log(max))
- Space: O(2^n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
