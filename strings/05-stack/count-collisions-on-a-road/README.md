# Count Collisions on a Road

**Difficulty:** Medium · **Source:** [LeetCode 2211](https://leetcode.com/problems/count-collisions-on-a-road/)

## Problem

Cars move left, right or stay. A head-on crash counts 2 and hitting a stopped car counts 1. Count them.

## Example

```text
input:  "RLRSLL"
output: 5
```

## Approach

Cars escaping leftwards on the left and rightwards on the right never crash. Every other **moving** car eventually does.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
