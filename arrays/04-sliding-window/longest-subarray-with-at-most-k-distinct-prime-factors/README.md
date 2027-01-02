# Longest Subarray With at Most K Distinct Prime Factors

**Difficulty:** Medium · **Source:** [LeetCode 4032](https://leetcode.com/problems/longest-subarray-with-at-most-k-distinct-prime-factors/)

## Problem

Longest subarray using at most `k` distinct prime factors.

## Example

```text
input:  [7, 6, 10, 12, 11], 3
output: 3
```

## Approach

**Sliding window** counting the primes present, with a smallest-prime sieve.

## Complexity

- Time: O(V log log V + n log V)
- Space: O(V)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
