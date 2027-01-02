# Selling Pieces of Wood

**Difficulty:** Hard · **Source:** [LeetCode 2312](https://leetcode.com/problems/selling-pieces-of-wood/)

## Problem

Most money from cutting a board into sellable rectangles.

## Example

```text
input:  3, 5, [[1, 4, 2], [2, 2, 7], [2, 1, 3]]
output: 19
```

## Approach

DP over sizes: **sell as is, or cut** horizontally or vertically.

## Complexity

- Time: O(mn(m + n))
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
