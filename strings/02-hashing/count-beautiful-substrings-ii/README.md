# Count Beautiful Substrings II

**Difficulty:** Hard · **Source:** [LeetCode 2949](https://leetcode.com/problems/count-beautiful-substrings-ii/)

## Problem

The same count, for strings of length up to 50,000.

## Example

```text
input:  "baeyh", 2
output: 2
```

## Approach

`(len/2)^2` divisible by `k` means the length is a multiple of a fixed **period**. Count prefix pairs with equal vowel-consonant balance and equal index modulo that period.

## Complexity

- Time: O(n + k)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
