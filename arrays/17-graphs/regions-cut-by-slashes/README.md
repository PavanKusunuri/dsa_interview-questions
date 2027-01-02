# Regions Cut By Slashes

**Difficulty:** Medium · **Source:** [LeetCode 959](https://leetcode.com/problems/regions-cut-by-slashes/)

## Problem

Count the regions formed by slashes drawn in a grid.

## Example

```text
input:  [" /", "/ "]
output: 2
```

## Approach

Cut each square into **four triangles** and union those not separated by a slash, including across neighbouring squares.

## Complexity

- Time: O(n^2 α)
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
