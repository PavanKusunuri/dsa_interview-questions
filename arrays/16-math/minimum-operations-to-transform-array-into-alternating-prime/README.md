# Minimum Operations to Transform Array into Alternating Prime

**Difficulty:** Medium · **Source:** [LeetCode 3896](https://leetcode.com/problems/minimum-operations-to-transform-array-into-alternating-prime/)

## Problem

Increments so that primes sit at even indices and non-primes at odd ones.

## Example

```text
input:  [1, 2, 3, 4]
output: 3
```

## Approach

**Sieve once**: even slots walk up to a prime; an odd slot needs 1 step, or 2 from the value 2.

## Complexity

- Time: O(V log log V + n)
- Space: O(V)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
