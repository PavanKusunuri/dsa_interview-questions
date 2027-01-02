# Widest Vertical Area Between Two Points Containing No Points

**Difficulty:** Easy · **Source:** [LeetCode 1637](https://leetcode.com/problems/widest-vertical-area-between-two-points-containing-no-points/)

## Problem

Widest vertical strip containing no points.

## Example

```text
input:  [[8, 7], [9, 9], [7, 4], [9, 7]]
output: 1
```

## Approach

Only x matters: the **largest gap between sorted x values**.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
