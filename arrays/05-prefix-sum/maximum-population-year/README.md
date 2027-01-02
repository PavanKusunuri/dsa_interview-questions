# Maximum Population Year

**Difficulty:** Easy · **Source:** [LeetCode 1854](https://leetcode.com/problems/maximum-population-year/)

## Problem

Earliest year with the most people alive.

## Example

```text
input:  [[1993, 1999], [2000, 2010]]
output: 1993
```

## Approach

**Difference array** over the years: +1 at birth, -1 at death.

## Complexity

- Time: O(n + years)
- Space: O(years)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
