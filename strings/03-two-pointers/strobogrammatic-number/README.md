# Strobogrammatic Number

**Difficulty:** Easy · **Source:** [LeetCode 246](https://leetcode.com/problems/strobogrammatic-number/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Does the number look the same after rotating it 180 degrees?

## Example

```text
input:  "69"
output: true
```

## Approach

Two pointers: each pair must be one of `00`, `11`, `88`, `69`, `96`. The middle digit of an odd length must be `0`, `1` or `8`, which the same rule covers.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
