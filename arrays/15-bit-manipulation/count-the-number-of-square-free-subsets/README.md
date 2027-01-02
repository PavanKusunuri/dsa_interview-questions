# Count the Number of Square-Free Subsets

**Difficulty:** Medium · **Source:** [LeetCode 2572](https://leetcode.com/problems/count-the-number-of-square-free-subsets/)

## Problem

Count non-empty subsets whose product has no square factor.

## Example

```text
input:  [3, 4, 4, 5]
output: 3
```

## Approach

**Bitmask DP over the ten primes** below 30; ones can be added to any subset.

## Complexity

- Time: O(30 * 2^10)
- Space: O(2^10)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
