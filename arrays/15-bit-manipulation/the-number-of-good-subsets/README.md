# The Number of Good Subsets

**Difficulty:** Hard · **Source:** [LeetCode 1994](https://leetcode.com/problems/the-number-of-good-subsets/)

## Problem

Count subsets whose product is a product of distinct primes.

## Example

```text
input:  [1, 2, 3, 4]
output: 6
```

## Approach

Only numbers up to 30 and ten primes: **bitmask DP over primes used**, handling 1s at the end.

## Complexity

- Time: O(30 * 2^10)
- Space: O(2^10)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
