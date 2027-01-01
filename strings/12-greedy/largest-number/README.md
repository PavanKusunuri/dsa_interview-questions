# Largest Number

**Difficulty:** Medium · **Source:** [LeetCode 179](https://leetcode.com/problems/largest-number/)

## Problem

Arrange non-negative integers to form the largest possible number.

## Example

```text
input:  [10, 2]
output: "210"
```

## Approach

Sort as strings with a custom order: `a` goes before `b` if `a + b > b + a`. Collapse an all-zero result to `"0"`.

## Complexity

- Time: O(n log n * L)
- Space: O(n * L)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
