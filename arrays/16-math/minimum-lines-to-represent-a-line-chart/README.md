# Minimum Lines to Represent a Line Chart

**Difficulty:** Medium · **Source:** [LeetCode 2280](https://leetcode.com/problems/minimum-lines-to-represent-a-line-chart/)

## Problem

Fewest straight segments needed to draw a price chart.

## Example

```text
input:  [[1, 7], [2, 6], [3, 5], [4, 4], [5, 4], [6, 3], [7, 2], [8, 1]]
output: 3
```

## Approach

Sort by day and start a new line when the slope changes, comparing slopes by **cross-multiplying**.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
