# Maximum Value of K Coins From Piles

**Difficulty:** Hard · **Source:** [LeetCode 2218](https://leetcode.com/problems/maximum-value-of-k-coins-from-piles/)

## Problem

Most value from taking exactly `k` coins off the tops of piles.

## Example

```text
input:  [[1, 100, 3], [7, 8, 9]], 2
output: 101
```

## Approach

**Knapsack over piles**: choose how many coins to take from each one's top.

## Complexity

- Time: O(k * total coins)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
