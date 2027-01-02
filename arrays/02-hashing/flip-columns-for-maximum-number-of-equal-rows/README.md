# Flip Columns For Maximum Number of Equal Rows

**Difficulty:** Medium · **Source:** [LeetCode 1072](https://leetcode.com/problems/flip-columns-for-maximum-number-of-equal-rows/)

## Problem

Most rows that can be made uniform by flipping some columns.

## Example

```text
input:  [[0, 1], [1, 1]]
output: 1
```

## Approach

Rows that can be uniform together are **equal or complementary**: normalise each by its first bit.

## Complexity

- Time: O(mn)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
