# Rearranging Fruits

**Difficulty:** Hard · **Source:** [LeetCode 2561](https://leetcode.com/problems/rearranging-fruits/)

## Problem

Cheapest swaps to make two fruit baskets contain the same values.

## Example

```text
input:  [4, 2, 2, 2], [1, 4, 1, 2]
output: 1
```

## Approach

Find the surplus values; each swap costs the smaller one, or **twice the global minimum** by using it as a go-between.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
