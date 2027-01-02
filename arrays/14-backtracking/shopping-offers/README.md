# Shopping Offers

**Difficulty:** Medium · **Source:** [LeetCode 638](https://leetcode.com/problems/shopping-offers/)

## Problem

Cheapest way to buy exactly the needed items using unit prices and bundle offers.

## Example

```text
input:  [2, 5], [[3, 0, 5], [1, 2, 10]], [3, 2]
output: 14
```

## Approach

**Memoised search** on the remaining needs: try buying everything at unit price, or applying any offer that fits.

## Complexity

- Time: O(offers * n * states)
- Space: O(states)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
