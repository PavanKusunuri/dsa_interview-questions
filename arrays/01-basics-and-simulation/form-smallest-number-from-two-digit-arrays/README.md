# Form Smallest Number From Two Digit Arrays

**Difficulty:** Easy · **Source:** [LeetCode 2605](https://leetcode.com/problems/form-smallest-number-from-two-digit-arrays/)

## Problem

Smallest number using at least one digit from each array.

## Example

```text
input:  [4, 1, 3], [5, 7]
output: 15
```

## Approach

A **shared digit** wins; otherwise join the two minimum digits, smaller first.

## Complexity

- Time: O(n + m)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
