# Minimum K to Reduce Array Within Limit

**Difficulty:** Medium · **Source:** [LeetCode 3824](https://leetcode.com/problems/minimum-k-to-reduce-array-within-limit/)

## Problem

Smallest `k` whose operation count is at most `k` squared.

## Example

```text
input:  [3, 7, 5]
output: 3
```

## Approach

The condition is monotone: **binary search `k`**.

## Complexity

- Time: O(n log V)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
