# Minimum Number of Days to Make m Bouquets

**Difficulty:** Medium · **Source:** [LeetCode 1482](https://leetcode.com/problems/minimum-number-of-days-to-make-m-bouquets/)

## Problem

Earliest day on which `m` bouquets of `k` adjacent bloomed flowers can be made, or -1.

## Example

```text
input:  [1, 10, 3, 10, 2], 3, 1
output: 3
```

## Approach

Waiting longer only helps, so **binary search the day**, counting bouquets from runs of bloomed flowers.

## Complexity

- Time: O(n log max)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
