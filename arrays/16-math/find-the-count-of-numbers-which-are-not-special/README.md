# Find the Count of Numbers Which Are Not Special

**Difficulty:** Medium · **Source:** [LeetCode 3233](https://leetcode.com/problems/find-the-count-of-numbers-which-are-not-special/)

## Problem

Count numbers in a range that do not have exactly two proper divisors.

## Example

```text
input:  5, 7
output: 3
```

## Approach

The special numbers are **squares of primes**: sieve up to the square root of `r`.

## Complexity

- Time: O(sqrt(r) log log r)
- Space: O(sqrt(r))

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
