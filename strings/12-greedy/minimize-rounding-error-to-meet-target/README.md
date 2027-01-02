# Round Prices to Hit a Total

**Difficulty:** Medium · **Source:** [LeetCode 1058](https://leetcode.com/problems/minimize-rounding-error-to-meet-target/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Round each price down or up so they add to `target`. Return the smallest total rounding error to 3 decimals, or `-1`.

## Example

```text
input:  ["0.700", "2.800", "4.900"], 8
output: "1.000"
```

## Approach

Work in thousandths. The number of prices to round **up** is fixed by the target; choose those with the largest fractions.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
