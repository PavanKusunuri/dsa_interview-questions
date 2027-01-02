# Maximum Requests Without Violating the Limit

**Difficulty:** Medium · **Source:** [LeetCode 3851](https://leetcode.com/problems/maximum-requests-without-violating-the-limit/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

A user breaks the limit if more than `k` of their requests fall in some `[t, t + window]`. Drop requests so nobody does, and return how many remain.

## Example

```text
input:  [[1, 1], [2, 1], [1, 7], [2, 8]], 1, 4
output: 4
```

## Approach

Per user in time order, **keep a request when fewer than `k` kept ones** are within the window.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
