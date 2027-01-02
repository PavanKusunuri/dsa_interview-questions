# Check If a Number Is Majority Element in a Sorted Array

**Difficulty:** Easy · **Source:** [LeetCode 1150](https://leetcode.com/problems/check-if-a-number-is-majority-element-in-a-sorted-array/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Does `target` appear more than `n / 2` times in a sorted array?

## Example

```text
input:  [2, 4, 5, 5, 5, 5, 5, 6, 6], 5
output: true
```

## Approach

**Binary search** for its first position and look half an array further.

## Complexity

- Time: O(log n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
