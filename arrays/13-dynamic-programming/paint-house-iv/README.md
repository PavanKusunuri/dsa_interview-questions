# Paint House IV

**Difficulty:** Medium · **Source:** [LeetCode 3429](https://leetcode.com/problems/paint-house-iv/)

## Problem

Cheapest painting with differing neighbours and differing mirror houses.

## Example

```text
input:  4, [[3, 5, 7], [6, 2, 9], [4, 8, 1], [7, 3, 5]]
output: 9
```

## Approach

DP from the outside in over **mirror pairs**: six colour pairs, each differing from the previous on both sides.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
