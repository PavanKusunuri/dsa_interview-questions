# Minimum Cost For Tickets

**Difficulty:** Medium · **Source:** [LeetCode 983](https://leetcode.com/problems/minimum-cost-for-tickets/)

## Problem

Cheapest set of 1, 7 and 30 day passes covering all travel days.

## Example

```text
input:  [1, 4, 6, 7, 8, 20], [2, 7, 15]
output: 11
```

## Approach

DP over days of the year: on a travel day take the **cheapest pass ending today**.

## Complexity

- Time: O(365)
- Space: O(365)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
