# Diet Plan Performance

**Difficulty:** Easy · **Source:** [LeetCode 1176](https://leetcode.com/problems/diet-plan-performance/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Score every run of `k` days: `-1` if its calories are below `lower`, `+1` if above `upper`. Return the total.

## Example

```text
input:  [1, 2, 3, 4, 5], 1, 3, 3
output: 0
```

## Approach

A **fixed-size sliding sum**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
