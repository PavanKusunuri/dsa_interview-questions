# Distinct Prime Factors of Product of Array

**Difficulty:** Medium · **Source:** [LeetCode 2521](https://leetcode.com/problems/distinct-prime-factors-of-product-of-array/)

## Problem

Number of distinct primes dividing the product of the array.

## Example

```text
input:  [2, 4, 3, 7, 10, 6]
output: 4
```

## Approach

**Factor each value** by trial division into a shared set.

## Complexity

- Time: O(n sqrt(max))
- Space: O(primes)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
