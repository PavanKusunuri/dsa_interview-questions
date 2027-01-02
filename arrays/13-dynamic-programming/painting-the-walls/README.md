# Painting the Walls

**Difficulty:** Hard · **Source:** [LeetCode 2742](https://leetcode.com/problems/painting-the-walls/)

## Problem

Cheapest painting when a free painter works while the paid one is busy.

## Example

```text
input:  [1, 2, 3, 2], [1, 2, 3, 2]
output: 3
```

## Approach

Hiring wall `i` covers **`time[i] + 1` walls**: a minimum-cost knapsack.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
