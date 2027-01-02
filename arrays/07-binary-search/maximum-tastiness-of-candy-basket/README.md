# Maximum Tastiness of Candy Basket

**Difficulty:** Medium · **Source:** [LeetCode 2517](https://leetcode.com/problems/maximum-tastiness-of-candy-basket/)

## Problem

Largest minimum price gap in a basket of `k` candies.

## Example

```text
input:  [13, 5, 1, 8, 21, 2], 3
output: 8
```

## Approach

**Binary search the gap**, greedily picking from the sorted prices.

## Complexity

- Time: O(n log n + n log max)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
