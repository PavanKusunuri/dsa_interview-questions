# Maximum and Minimum Sums of at Most Size K Subsequences

**Difficulty:** Medium · **Source:** [LeetCode 3428](https://leetcode.com/problems/maximum-and-minimum-sums-of-at-most-size-k-subsequences/)

## Problem

Sum of max plus min over all subsequences of at most `k` elements.

## Example

```text
input:  [1, 2, 3], 2
output: 24
```

## Approach

After sorting, element `i` is the max for **sum of C(i, j), j < k** subsequences; update that sum incrementally.

## Complexity

- Time: O(n log n + nk)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
