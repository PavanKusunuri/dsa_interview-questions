# Plates Between Candles

**Difficulty:** Medium · **Source:** [LeetCode 2055](https://leetcode.com/problems/plates-between-candles/)

## Problem

For each query range, count the `*` plates that have a candle `|` on both sides within the range.

## Example

```text
input:  "**|**|***|", [[2, 5], [5, 9]]
output: [2, 3]
```

## Approach

Precompute plate prefix sums and, for every index, the nearest candle to the left and right. Each query then takes O(1).

## Complexity

- Time: O(n + q)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
