# Maximum Profitable Triplets With Increasing Prices II

**Difficulty:** Hard · **Source:** [LeetCode 2921](https://leetcode.com/problems/maximum-profitable-triplets-with-increasing-prices-ii/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

The same best increasing triplet of profits, for large inputs and prices up to 5000.

## Example

```text
input:  [10, 2, 3, 4], [100, 2, 7, 10]
output: 19
```

## Approach

Two **Fenwick trees of maxima** over price: best cheaper before, best dearer after.

## Complexity

- Time: O(n log V)
- Space: O(V)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
