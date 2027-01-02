# Count Prime-Gap Balanced Subarrays

**Difficulty:** Medium · **Source:** [LeetCode 3589](https://leetcode.com/problems/count-prime-gap-balanced-subarrays/)

## Problem

Count subarrays with at least two primes whose spread is at most `k`.

## Example

```text
input:  [1, 2, 3], 1
output: 2
```

## Approach

**Sliding window with deques** over the primes; valid starts end at the second-latest prime.

## Complexity

- Time: O(n + V log log V)
- Space: O(n + V)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
