# Divide Array Into Increasing Sequences

**Difficulty:** Hard · **Source:** [LeetCode 1121](https://leetcode.com/problems/divide-array-into-increasing-sequences/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Can a sorted array be split into disjoint strictly increasing subsequences, each of length at least `k`?

## Example

```text
input:  [1, 2, 2, 3, 3, 4, 4], 3
output: true
```

## Approach

The most frequent value forces that many subsequences, so **`max frequency * k <= n`**.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
