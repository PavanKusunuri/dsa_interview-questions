# Fixed Point

**Difficulty:** Easy · **Source:** [LeetCode 1064](https://leetcode.com/problems/fixed-point/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Return the smallest index `i` with `arr[i] == i` in a sorted array of distinct integers, or `-1`.

## Example

```text
input:  [-10, -5, 0, 3, 7]
output: 3
```

## Approach

`arr[i] - i` never decreases, so **binary search** for its first zero.

## Complexity

- Time: O(log n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
