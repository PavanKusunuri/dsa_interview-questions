# Steps to Reduce a Binary Number to One

**Difficulty:** Medium · **Source:** [LeetCode 1404](https://leetcode.com/problems/number-of-steps-to-reduce-a-number-in-binary-representation-to-one/)

## Problem

Halve if even, add one if odd. Count steps to reach 1, given the binary string.

## Example

```text
input:  "1101"
output: 6
```

## Approach

Process bits from the right with a carry. An odd current bit costs 2 steps (add, then halve) and creates a carry; an even one costs 1.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
