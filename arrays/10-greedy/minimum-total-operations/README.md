# Minimum Total Operations

**Difficulty:** Easy · **Source:** [LeetCode 3353](https://leetcode.com/problems/minimum-total-operations/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

One operation adds any integer to a whole prefix. Return the fewest operations to make all elements equal.

## Example

```text
input:  [1, 4, 2]
output: 2
```

## Approach

Each operation fixes one boundary, so count the **adjacent pairs that differ**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
