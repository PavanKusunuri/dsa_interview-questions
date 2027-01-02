# Minimum Possible Maximum Waiting Time

**Difficulty:** Hard · **Source:** [LeetCode 4009](https://leetcode.com/problems/minimum-possible-maximum-waiting-time/)

## Problem

Smallest worst wait at two fuel dispensers while serving the most cars.

## Example

```text
input:  [6, 8, 4, 6, 5], [16, 13]
output: 6
```

## Approach

DP over **fuel used and remaining busy time** of each dispenser, car by car.

## Complexity

- Time: O(n * F * D)
- Space: O(F * D)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
