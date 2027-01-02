# Paint House III

**Difficulty:** Hard · **Source:** [LeetCode 1473](https://leetcode.com/problems/paint-house-iii/)

## Problem

Cheapest way to paint the houses so they form exactly `target` same-colour blocks.

## Example

```text
input:  [0, 0, 0, 0, 0], [[1, 10], [10, 1], [10, 1], [1, 10], [5, 1]], 5, 2, 3
output: 9
```

## Approach

DP over houses keyed by **(last colour, number of blocks)**.

## Complexity

- Time: O(m * target * n^2)
- Space: O(target * n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
