# Find the Number of Ways to Place People I

**Difficulty:** Medium · **Source:** [LeetCode 3025](https://leetcode.com/problems/find-the-number-of-ways-to-place-people-i/)

## Problem

Pairs where one point is upper-left of another with nothing in between (small input).

## Example

```text
input:  [[1, 1], [2, 2], [3, 3]]
output: 0
```

## Approach

Sort by `x` ascending, `y` descending; scanning right, a partner must **raise the best `y`** below the start.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
