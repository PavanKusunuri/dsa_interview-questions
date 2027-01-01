# Fewest Changes for K Semi-Palindromes

**Difficulty:** Hard · **Source:** [LeetCode 2911](https://leetcode.com/problems/minimum-changes-to-make-k-semi-palindromes/)

## Problem

Split into `k` parts of length at least 2. A part is a semi-palindrome if, for a proper divisor `d`, its letters grouped by index mod `d` form palindromes.

## Example

```text
input:  "abcac", 2
output: 1
```

## Approach

Precompute the change cost of every substring over all divisors `d`, then a partition DP.

## Complexity

- Time: O(n^3 * divisors + n^2 * k)
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
