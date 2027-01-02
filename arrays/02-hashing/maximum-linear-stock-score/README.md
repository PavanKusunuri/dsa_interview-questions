# Maximum Linear Stock Score

**Difficulty:** Medium · **Source:** [LeetCode 2898](https://leetcode.com/problems/maximum-linear-stock-score/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Choose indices (1-indexed) where each price step equals the index step. Return the largest sum of chosen prices.

## Example

```text
input:  [1, 5, 3, 7, 8]
output: 20
```

## Approach

The condition means **`price - index` is constant**; sum each group.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
