# Find Subsequence of Length K With the Largest Sum

**Difficulty:** Easy · **Source:** [LeetCode 2099](https://leetcode.com/problems/find-subsequence-of-length-k-with-the-largest-sum/)

## Problem

A subsequence of length `k` with the largest sum.

## Example

```text
input:  [2, 1, 3, 3], 2
output: [3, 3]   (other answers may also be valid)
```

## Approach

Take the **indices of the `k` largest values**, then restore their original order.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
