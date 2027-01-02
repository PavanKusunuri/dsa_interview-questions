# Maximum Energy Boost From Two Drinks

**Difficulty:** Medium · **Source:** [LeetCode 3259](https://leetcode.com/problems/maximum-energy-boost-from-two-drinks/)

## Problem

Most energy when switching drinks costs one idle hour.

## Example

```text
input:  [1, 3, 1], [3, 1, 1]
output: 5
```

## Approach

Track the **best total ending on each drink**; switching takes the other's total from an hour earlier.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
