# Minimum Cost Homecoming of a Robot in a Grid

**Difficulty:** Medium · **Source:** [LeetCode 2087](https://leetcode.com/problems/minimum-cost-homecoming-of-a-robot-in-a-grid/)

## Problem

Cheapest way for a robot to get home when entering a row or column costs money.

## Example

```text
input:  [1, 0], [2, 3], [5, 4, 3], [8, 2, 6, 7]
output: 18
```

## Approach

Every path must cross the rows and columns in between, so **add exactly those costs**.

## Complexity

- Time: O(m + n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
