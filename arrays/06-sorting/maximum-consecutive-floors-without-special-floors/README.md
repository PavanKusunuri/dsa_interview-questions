# Maximum Consecutive Floors Without Special Floors

**Difficulty:** Medium · **Source:** [LeetCode 2274](https://leetcode.com/problems/maximum-consecutive-floors-without-special-floors/)

## Problem

Longest stretch of floors without a special floor.

## Example

```text
input:  2, 9, [4, 6]
output: 3
```

## Approach

Sort, add **sentinels just outside the range**, and take the largest gap.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
