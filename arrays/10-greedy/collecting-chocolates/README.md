# Collecting Chocolates

**Difficulty:** Medium · **Source:** [LeetCode 2735](https://leetcode.com/problems/collecting-chocolates/)

## Problem

Cheapest way to collect every type when all types can be rotated for a fee.

## Example

```text
input:  [20, 1, 15], 5
output: 13
```

## Approach

Try **each number of rotations**, keeping the cheapest price seen for every chocolate.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
