# Maximum Product of Subsequences With an Alternating Sum Equal to K

**Difficulty:** Hard · **Source:** [LeetCode 3509](https://leetcode.com/problems/maximum-product-of-subsequences-with-an-alternating-sum-equal-to-k/)

## Problem

Largest bounded product of a subsequence with a given alternating sum.

## Example

```text
input:  [1, 2, 3], 2, 10
output: 6
```

## Approach

DP over **(parity, capped product)** with a bitset of reachable alternating sums.

## Complexity

- Time: O(n * P * S / 64)
- Space: O(P * S / 64)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
