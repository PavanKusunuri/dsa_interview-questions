# Minimum Number of Primes to Sum to Target

**Difficulty:** Medium · **Source:** [LeetCode 3610](https://leetcode.com/problems/minimum-number-of-primes-to-sum-to-target/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Using the first `m` primes, each any number of times, return the fewest that sum to `n`, or `-1`.

## Example

```text
input:  10, 2
output: 4
```

## Approach

**Coin change** where the coins are primes no larger than `n`.

## Complexity

- Time: O(n * primes)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
