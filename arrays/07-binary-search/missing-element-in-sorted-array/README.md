# Missing Element in Sorted Array

**Difficulty:** Medium · **Source:** [LeetCode 1060](https://leetcode.com/problems/missing-element-in-sorted-array/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Return the `k`-th number missing from a sorted array of distinct integers, counting from its first element.

## Example

```text
input:  [4, 7, 9, 10], 1
output: 5
```

## Approach

Up to index `i`, `nums[i] - nums[0] - i` numbers are missing; **binary search** that count.

## Complexity

- Time: O(log n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
