# Earliest Finish Time for Land and Water Rides I

**Difficulty:** Easy · **Source:** [LeetCode 3633](https://leetcode.com/problems/earliest-finish-time-for-land-and-water-rides-i/)

## Problem

Earliest finish taking one land and one water ride (small input).

## Example

```text
input:  [2, 8], [4, 1], [6], [3]
output: 9
```

## Approach

For each order, take the **earliest-finishing first ride**, then the best second ride.

## Complexity

- Time: O(n + m)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
