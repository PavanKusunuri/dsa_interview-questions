# Minimum Operations to Make Subarray Elements Equal

**Difficulty:** Medium · **Source:** [LeetCode 3422](https://leetcode.com/problems/minimum-operations-to-make-subarray-elements-equal/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Each operation changes one element by 1. Return the fewest operations to make some subarray of size `k` all equal.

## Example

```text
input:  [4, -3, 2, 1, -4, 6], 3
output: 5
```

## Approach

The best target is the window's **median**; two Fenwick trees give it and the sums on each side.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
