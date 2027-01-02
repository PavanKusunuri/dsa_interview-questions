# Count Primes

**Difficulty:** Medium · **Source:** [LeetCode 204](https://leetcode.com/problems/count-primes/)

## Problem

Count primes smaller than `n`.

## Example

```text
input:  10
output: 4
```

## Approach

**Sieve of Eratosthenes**, crossing out multiples from each prime's square.

## Complexity

- Time: O(n log log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
