# Minimum Total Cost to Make Arrays Unequal

**Difficulty:** Hard · **Source:** [LeetCode 2499](https://leetcode.com/problems/minimum-total-cost-to-make-arrays-unequal/)

## Problem

Cheapest swaps so no position matches the other array.

## Example

```text
input:  [1, 2, 3, 4, 5], [1, 2, 3, 4, 5]
output: 10
```

## Approach

Positions that clash must be swapped. If one value dominates them, **borrow the cheapest other positions**.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
