# Minimum Domino Rotations For Equal Row

**Difficulty:** Medium · **Source:** [LeetCode 1007](https://leetcode.com/problems/minimum-domino-rotations-for-equal-row/)

## Problem

Fewest swaps so that one row of dominoes shows a single value.

## Example

```text
input:  [2, 1, 2, 4, 2, 2], [5, 2, 6, 2, 3, 2]
output: 2
```

## Approach

The value must be **`tops[0]` or `bottoms[0]`**; check each.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
