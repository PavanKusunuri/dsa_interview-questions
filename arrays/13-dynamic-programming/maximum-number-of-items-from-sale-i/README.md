# Maximum Number of Items From Sale I

**Difficulty:** Medium · **Source:** [LeetCode 3946](https://leetcode.com/problems/maximum-number-of-items-from-sale-i/)

## Problem

Most items when a first purchase gives free copies of items with divisible factors.

## Example

```text
input:  [[6, 2], [2, 6], [3, 4]], 9
output: 4
```

## Approach

**0/1 knapsack** for first purchases (with their bonus), then spend the rest on the cheapest item.

## Complexity

- Time: O(n * budget + V log V)
- Space: O(budget + V)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
