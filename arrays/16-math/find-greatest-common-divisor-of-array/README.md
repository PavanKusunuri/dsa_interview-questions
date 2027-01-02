# Find Greatest Common Divisor of Array

**Difficulty:** Easy · **Source:** [LeetCode 1979](https://leetcode.com/problems/find-greatest-common-divisor-of-array/)

## Problem

Gcd of the smallest and largest elements.

## Example

```text
input:  [2, 5, 6, 9, 10]
output: 2
```

## Approach

Find both extremes and apply **Euclid's algorithm**.

## Complexity

- Time: O(n + log max)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
