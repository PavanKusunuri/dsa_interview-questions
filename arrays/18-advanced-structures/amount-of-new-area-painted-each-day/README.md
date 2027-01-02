# Amount of New Area Painted Each Day

**Difficulty:** Hard · **Source:** [LeetCode 2158](https://leetcode.com/problems/amount-of-new-area-painted-each-day/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Day `i` paints `[start, end)`. Return how much new area is painted each day.

## Example

```text
input:  [[1, 4], [4, 7], [5, 8]]
output: [3, 3, 1]
```

## Approach

Remember, for each painted unit, **how far the painted run extends**, and jump over it.

## Complexity

- Time: O(n + M) amortised
- Space: O(M)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
