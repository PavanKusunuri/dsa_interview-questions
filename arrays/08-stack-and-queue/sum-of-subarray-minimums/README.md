# Sum of Subarray Minimums

**Difficulty:** Medium · **Source:** [LeetCode 907](https://leetcode.com/problems/sum-of-subarray-minimums/)

## Problem

Sum of the minimum of every subarray, modulo 1e9+7.

## Example

```text
input:  [3, 1, 2, 4]
output: 17
```

## Approach

A **monotonic stack** gives, for each element, how many subarrays it is the minimum of.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
