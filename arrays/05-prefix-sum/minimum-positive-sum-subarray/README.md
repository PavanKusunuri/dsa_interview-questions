# Minimum Positive Sum Subarray 

**Difficulty:** Easy · **Source:** [LeetCode 3364](https://leetcode.com/problems/minimum-positive-sum-subarray/)

## Problem

Smallest positive sum among subarrays with length between `l` and `r`.

## Example

```text
input:  [3, -2, 1, 4], 2, 3
output: 1
```

## Approach

**Try every allowed length** using prefix sums.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
