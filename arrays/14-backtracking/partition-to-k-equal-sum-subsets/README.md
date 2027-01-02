# Partition to K Equal Sum Subsets

**Difficulty:** Medium · **Source:** [LeetCode 698](https://leetcode.com/problems/partition-to-k-equal-sum-subsets/)

## Problem

Can the numbers be split into `k` groups of equal sum?

## Example

```text
input:  [4, 3, 2, 3, 5, 2, 1], 4
output: true
```

## Approach

DP over **subsets as bitmasks**: store how full the current group is for each reachable mask.

## Complexity

- Time: O(n * 2^n)
- Space: O(2^n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
