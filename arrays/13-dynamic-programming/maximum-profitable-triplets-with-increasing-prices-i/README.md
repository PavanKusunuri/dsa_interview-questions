# Maximum Profitable Triplets With Increasing Prices I

**Difficulty:** Medium · **Source:** [LeetCode 2907](https://leetcode.com/problems/maximum-profitable-triplets-with-increasing-prices-i/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Pick `i < j < k` with strictly increasing prices; return the largest total profit of the three, or `-1`.

## Example

```text
input:  [10, 2, 3, 4], [100, 2, 7, 10]
output: 19
```

## Approach

Fix the **middle item** and take the best cheaper item before and dearer item after.

## Complexity

- Time: O(n^2)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
