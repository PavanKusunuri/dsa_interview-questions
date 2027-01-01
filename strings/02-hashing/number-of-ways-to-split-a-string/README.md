# Ways to Split a Binary String into Three

**Difficulty:** Medium · **Source:** [LeetCode 1573](https://leetcode.com/problems/number-of-ways-to-split-a-string/)

## Problem

Split into three non-empty parts with the same number of `1`s. Count the ways, modulo 1e9+7.

## Example

```text
input:  "10101"
output: 4
```

## Approach

If the total is not a multiple of 3, there are none. With no ones, choose any two cuts. Otherwise each cut can sit anywhere in the **gap of zeros** between two specific ones.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
