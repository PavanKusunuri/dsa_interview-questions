# Minimize Deviation in Array

**Difficulty:** Hard · **Source:** [LeetCode 1675](https://leetcode.com/problems/minimize-deviation-in-array/)

## Problem

Smallest range after halving even numbers and doubling odd ones freely.

## Example

```text
input:  [1, 2, 3, 4]
output: 1
```

## Approach

Double every odd number first; then only halving is needed, so **repeatedly halve the maximum** while it is even.

## Complexity

- Time: O(n log n log max)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
