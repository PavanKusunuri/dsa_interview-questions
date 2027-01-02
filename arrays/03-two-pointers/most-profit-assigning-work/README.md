# Most Profit Assigning Work

**Difficulty:** Medium · **Source:** [LeetCode 826](https://leetcode.com/problems/most-profit-assigning-work/)

## Problem

Each worker takes the best-paying job within their ability. Total profit?

## Example

```text
input:  [2, 4, 6, 8, 10], [10, 20, 30, 40, 50], [4, 5, 6, 7]
output: 100
```

## Approach

Sort jobs and workers; sweep with a **running best profit**.

## Complexity

- Time: O(n log n + m log m)
- Space: O(n + m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
