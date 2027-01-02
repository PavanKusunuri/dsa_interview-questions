# Minimum Deletions to Make Array Divisible

**Difficulty:** Hard · **Source:** [LeetCode 2344](https://leetcode.com/problems/minimum-deletions-to-make-array-divisible/)

## Problem

Fewest deletions so the smallest element divides every target.

## Example

```text
input:  [2, 3, 2, 4, 3], [9, 6, 9, 3, 15]
output: 2
```

## Approach

A divisor of all targets divides their **gcd**; keep the smallest element that does.

## Complexity

- Time: O((n + m) log max)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
