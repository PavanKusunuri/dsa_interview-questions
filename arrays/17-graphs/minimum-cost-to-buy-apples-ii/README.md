# Minimum Cost to Buy Apples II

**Difficulty:** Hard · **Source:** [LeetCode 3928](https://leetcode.com/problems/minimum-cost-to-buy-apples-ii/)

## Problem

Cheapest way for every shop to get apples, paying more on the loaded return.

## Example

```text
input:  2, [8, 3], [[0, 1, 1, 2]]
output: [6, 3]
```

## Approach

The two trips are independent: **two Dijkstra runs per shop**, cut off at the local price.

## Complexity

- Time: O(n m log m)
- Space: O(n + m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
