# Distribute Repeating Integers

**Difficulty:** Hard · **Source:** [LeetCode 1655](https://leetcode.com/problems/distribute-repeating-integers/)

## Problem

Can each customer get their quantity, all of one value?

## Example

```text
input:  [1, 2, 3, 4], [2]
output: false
```

## Approach

Bitmask DP over customers: each distinct value may serve **any subset of the remaining customers** that fits its count.

## Complexity

- Time: O(v * 3^m)
- Space: O(2^m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
