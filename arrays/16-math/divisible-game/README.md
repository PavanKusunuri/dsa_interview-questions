# Divisible Game

**Difficulty:** Medium · **Source:** [LeetCode 3984](https://leetcode.com/problems/divisible-game/)

## Problem

Best score difference for a divisor and a subarray, times the divisor.

## Example

```text
input:  [1, 4, 6, 8]
output: 36
```

## Approach

A **prime divisor always does at least as well**: run Kadane for each prime that divides an element.

## Complexity

- Time: O(n sqrt(V) + Pn)
- Space: O(P)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
