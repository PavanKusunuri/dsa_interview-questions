# Largest Prime from Consecutive Prime Sum

**Difficulty:** Medium · **Source:** [LeetCode 3770](https://leetcode.com/problems/largest-prime-from-consecutive-prime-sum/)

## Problem

Largest prime up to `n` that is a sum of the first primes.

## Example

```text
input:  20
output: 17
```

## Approach

**Sieve**, then walk the running sum of primes.

## Complexity

- Time: O(n log log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
