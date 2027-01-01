# Largest K-Divisible Palindrome

**Difficulty:** Hard · **Source:** [LeetCode 3260](https://leetcode.com/problems/find-the-largest-palindrome-divisible-by-k/)

## Problem

Return the largest `n`-digit palindrome divisible by `k` (`k` from 1 to 9).

## Example

```text
input:  3, 5
output: "595"
```

## Approach

Each half digit fixes two places. Record which remainders the remaining positions can reach, then choose digits **greedily** from the outside.

## Complexity

- Time: O(10 * n * k)
- Space: O(n * k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
