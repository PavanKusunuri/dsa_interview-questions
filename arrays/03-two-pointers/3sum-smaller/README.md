# 3Sum Smaller

**Difficulty:** Medium · **Source:** [LeetCode 259](https://leetcode.com/problems/3sum-smaller/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Count index triplets `i < j < k` whose sum is strictly less than `target`.

## Example

```text
input:  [-2, 0, 1, 3], 2
output: 2
```

## Approach

Sort, fix the smallest, and use **two pointers**: when a pair fits, every closer right end fits too.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
