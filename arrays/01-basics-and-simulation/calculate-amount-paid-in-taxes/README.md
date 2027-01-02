# Calculate Amount Paid in Taxes

**Difficulty:** Easy · **Source:** [LeetCode 2303](https://leetcode.com/problems/calculate-amount-paid-in-taxes/)

## Problem

Tax owed on an income under progressive brackets.

## Example

```text
input:  [[3, 50], [7, 10], [12, 25]], 10
output: 2.65
```

## Approach

Tax **the slice of income inside each bracket** at its rate.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
