# One String Swap to Make Strings Equal

**Difficulty:** Easy · **Source:** [LeetCode 1790](https://leetcode.com/problems/check-if-one-string-swap-can-make-strings-equal/)

## Problem

Can at most one swap inside one string make the two equal-length strings identical?

## Example

```text
input:  "bank", "kanb"
output: true
```

## Approach

Collect the mismatched pairs. Allowed: no mismatches, or exactly two that mirror each other.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
