# Merge Operations for Minimum Travel Time

**Difficulty:** Hard · **Source:** [LeetCode 3538](https://leetcode.com/problems/merge-operations-for-minimum-travel-time/)

## Problem

Least travel time after exactly `k` sign merges.

## Example

```text
input:  10, 4, 1, [0, 3, 8, 10], [5, 8, 3, 6]
output: 62
```

## Approach

DP over the **last two kept signs**: they fix the speed on the next stretch.

## Complexity

- Time: O(n^2 k^2)
- Space: O(n^2 k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
