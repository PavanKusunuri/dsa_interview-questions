# Smallest Region Containing Both

**Difficulty:** Medium · **Source:** [LeetCode 1257](https://leetcode.com/problems/smallest-common-region/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Each list starts with a region followed by the regions inside it. Find the smallest region containing two given ones.

## Example

```text
input:  [["Earth", "North America", "South America"], ["North America", "United States", "Canada"], ["United States", "New York", "Boston"], ["Canada", "Ontario", "Q..., "Quebec", "New York"
output: "North America"
```

## Approach

This is a **lowest common ancestor**: collect one region's chain of parents, then climb from the other until you meet it.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
