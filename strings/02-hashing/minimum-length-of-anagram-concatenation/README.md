# Shortest Anagram Building Block

**Difficulty:** Medium · **Source:** [LeetCode 3138](https://leetcode.com/problems/minimum-length-of-anagram-concatenation/)

## Problem

`s` is a concatenation of anagrams of some `t`. Find the shortest possible length of `t`.

## Example

```text
input:  "abba"
output: 2
```

## Approach

Try each **divisor** of the length and check that all blocks have the same sorted letters.

## Complexity

- Time: O(divisors * n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
