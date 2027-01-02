# Largest Positive Integer That Exists With Its Negative

**Difficulty:** Easy · **Source:** [LeetCode 2441](https://leetcode.com/problems/largest-positive-integer-that-exists-with-its-negative/)

## Problem

Largest `k` for which both `k` and `-k` appear.

## Example

```text
input:  [-1, 2, -3, 3]
output: 3
```

## Approach

Check each positive value's **negation in a set**.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
