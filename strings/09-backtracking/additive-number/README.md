# Additive Number

**Difficulty:** Medium · **Source:** [LeetCode 306](https://leetcode.com/problems/additive-number/)

## Problem

Can the digits be split into a sequence where each number is the sum of the previous two (at least three numbers)?

## Example

```text
input:  "112358"
output: true
```

## Approach

The first two numbers determine everything. Try every pair of lengths, then verify greedily that each expected sum appears next. Reject leading zeros.

## Complexity

- Time: O(n^3)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
