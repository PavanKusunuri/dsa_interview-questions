# Number of Self-Divisible Permutations

**Difficulty:** Medium · **Source:** [LeetCode 2992](https://leetcode.com/problems/number-of-self-divisible-permutations/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Count permutations of `1..n` where `gcd(value, position) = 1` at every position.

## Example

```text
input:  1
output: 1
```

## Approach

**Bitmask DP** over the values used; the number used gives the position.

## Complexity

- Time: O(2^n n)
- Space: O(2^n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
