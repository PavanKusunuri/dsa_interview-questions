# Maximum Vacation Days

**Difficulty:** Hard · **Source:** [LeetCode 568](https://leetcode.com/problems/maximum-vacation-days/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Starting in city 0, each week you may stay or fly, then spend some vacation days. Given the flight matrix and `days[city][week]`, return the most vacation days.

## Example

```text
input:  [[0, 1, 1], [1, 0, 1], [1, 1, 0]], [[1, 3, 1], [6, 0, 3], [3, 3, 3]]
output: 12
```

## Approach

DP over **week and city**.

## Complexity

- Time: O(k n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
