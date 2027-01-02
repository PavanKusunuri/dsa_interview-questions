# Capacity To Ship Packages Within D Days

**Difficulty:** Medium · **Source:** [LeetCode 1011](https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/)

## Problem

Smallest ship capacity that moves all packages, in order, within `days` days.

## Example

```text
input:  [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 5
output: 15
```

## Approach

**Binary search the capacity**, simulating the days needed greedily.

## Complexity

- Time: O(n log sum)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
