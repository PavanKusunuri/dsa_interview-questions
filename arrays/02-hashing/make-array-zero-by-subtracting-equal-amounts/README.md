# Make Array Zero by Subtracting Equal Amounts

**Difficulty:** Easy · **Source:** [LeetCode 2357](https://leetcode.com/problems/make-array-zero-by-subtracting-equal-amounts/)

## Problem

Rounds of subtracting the smallest positive value until all are zero.

## Example

```text
input:  [1, 5, 0, 3, 5]
output: 3
```

## Approach

Each round clears one distinct value: **count distinct positives**.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
