# Make K-Subarray Sums Equal

**Difficulty:** Medium · **Source:** [LeetCode 2607](https://leetcode.com/problems/make-k-subarray-sums-equal/)

## Problem

Fewest unit changes so every circular window of length `k` has the same sum.

## Example

```text
input:  [1, 4, 1, 3], 2
output: 1
```

## Approach

Elements `k` apart must match, giving **`gcd(n, k)` groups**; move each group to its median.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
