# Count Special Subsequences

**Difficulty:** Medium · **Source:** [LeetCode 3404](https://leetcode.com/problems/count-special-subsequences/)

## Problem

Count spaced index quadruples with equal cross products.

## Example

```text
input:  [1, 2, 3, 4, 3, 6, 1]
output: 1
```

## Approach

Rewrite as **`a[p] / a[q] == a[s] / a[r]`** and count reduced left ratios while moving `r`.

## Complexity

- Time: O(n^2 log V)
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
