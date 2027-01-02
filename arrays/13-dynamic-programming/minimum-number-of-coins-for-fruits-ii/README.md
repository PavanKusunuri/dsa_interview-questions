# Minimum Number of Coins for Fruits II

**Difficulty:** Hard · **Source:** [LeetCode 2969](https://leetcode.com/problems/minimum-number-of-coins-for-fruits-ii/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Buying fruit `i` (1-indexed) lets you take the next `i` fruits free. Return the fewest coins to get them all (large input).

## Example

```text
input:  [3, 1, 2]
output: 4
```

## Approach

DP from the back; a **monotonic deque** gives the window minimum.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
