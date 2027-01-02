# Prime Pairs With Target Sum

**Difficulty:** Medium · **Source:** [LeetCode 2761](https://leetcode.com/problems/prime-pairs-with-target-sum/)

## Problem

All pairs of primes that add up to `n`.

## Example

```text
input:  10
output: [[3, 7], [5, 5]]
```

## Approach

**Sieve** to `n`, then check each smaller half.

## Complexity

- Time: O(n log log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
