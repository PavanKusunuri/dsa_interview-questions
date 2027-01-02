# Maximum Trailing Zeros in a Cornered Path

**Difficulty:** Medium · **Source:** [LeetCode 2245](https://leetcode.com/problems/maximum-trailing-zeros-in-a-cornered-path/)

## Problem

Most trailing zeros in the product along a path with at most one turn.

## Example

```text
input:  [[23, 17, 15, 3, 20], [8, 1, 20, 27, 11], [9, 4, 6, 2, 21], [40, 9, 1, 10, 6], [22, 7, 4, 5, 3]]
output: 3
```

## Approach

**Prefix counts of factors 2 and 5** by row and column; treat each cell as the corner.

## Complexity

- Time: O(mn log max)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
