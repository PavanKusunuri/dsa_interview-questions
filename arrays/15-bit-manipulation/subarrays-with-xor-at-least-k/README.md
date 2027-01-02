# Subarrays with XOR at Least K

**Difficulty:** Hard · **Source:** [LeetCode 3632](https://leetcode.com/problems/subarrays-with-xor-at-least-k/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Count subarrays whose XOR is at least `k`.

## Example

```text
input:  [3, 1, 2, 3], 2
output: 6
```

## Approach

Count earlier prefix XORs by **high bits**: each zero bit of `k` is a place where the result can first exceed it.

## Complexity

- Time: O(n * bits)
- Space: O(n * bits)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
