# Minimum Number of Increasing Subsequence to Be Removed

**Difficulty:** Hard · **Source:** [LeetCode 3231](https://leetcode.com/problems/minimum-number-of-increasing-subsequence-to-be-removed/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Each operation removes a strictly increasing subsequence. Return the fewest operations to empty the array.

## Example

```text
input:  [5, 3, 1, 4, 2]
output: 3
```

## Approach

Dilworth: it equals the length of the **longest non-increasing subsequence**.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
