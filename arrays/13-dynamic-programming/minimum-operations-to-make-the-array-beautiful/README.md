# Minimum Operations to Make the Array Beautiful

**Difficulty:** Medium · **Source:** [LeetCode 3717](https://leetcode.com/problems/minimum-operations-to-make-the-array-beautiful/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Increase elements so each is divisible by the one before it. Return the fewest increments.

## Example

```text
input:  [3, 7, 9]
output: 2
```

## Approach

DP over the **value each element ends with**; twice the largest value is always enough.

## Complexity

- Time: O(n * V log V)
- Space: O(V)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
