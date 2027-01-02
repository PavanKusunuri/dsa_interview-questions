# Max Increase to Keep City Skyline

**Difficulty:** Medium · **Source:** [LeetCode 807](https://leetcode.com/problems/max-increase-to-keep-city-skyline/)

## Problem

Total height that can be added to buildings without changing any skyline.

## Example

```text
input:  [[3, 0, 8, 4], [2, 4, 5, 7], [9, 2, 6, 3], [0, 3, 1, 0]]
output: 35
```

## Approach

Each building may rise to the **smaller of its row maximum and column maximum**.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
