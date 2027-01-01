# Best Currency Round Trip over Two Days

**Difficulty:** Medium · **Source:** [LeetCode 3387](https://leetcode.com/problems/maximize-amount-after-two-days-of-conversions/)

## Problem

Convert on day 1 at one rate table, then on day 2 at another, ending in the starting currency. Maximise the amount.

## Example

```text
input:  "EUR", [["EUR", "USD"], ["USD", "JPY"]], [2, 3], [["JPY", "USD"], ["USD", "CHF"], ["CHF", "EUR"]], [4, 5, 6]
output: 720.0
```

## Approach

The rates are consistent, so **BFS from the start** in each table gives every currency's value. The best round trip is the largest ratio of day-1 to day-2 values (rounded to 5 places here).

## Complexity

- Time: O(n + m)
- Space: O(n + m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
