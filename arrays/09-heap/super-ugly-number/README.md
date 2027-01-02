# Super Ugly Number

**Difficulty:** Medium · **Source:** [LeetCode 313](https://leetcode.com/problems/super-ugly-number/)

## Problem

`n`-th positive integer whose prime factors all come from `primes`.

## Example

```text
input:  12, [2, 7, 13, 19]
output: 32
```

## Approach

Pop numbers from a **min-heap in order**; multiply each only by primes up to its smallest factor, so no duplicates arise.

## Complexity

- Time: O(n * k log(nk))
- Space: O(nk)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
