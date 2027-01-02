# Maximum Subarray Sum After One Operation

**Difficulty:** Medium · **Source:** [LeetCode 1746](https://leetcode.com/problems/maximum-subarray-sum-after-one-operation/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Replace exactly one element with its square. Return the largest subarray sum possible.

## Example

```text
input:  [2, -1, -4, -3]
output: 17
```

## Approach

Kadane with **two states**: square not yet used, and used.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
