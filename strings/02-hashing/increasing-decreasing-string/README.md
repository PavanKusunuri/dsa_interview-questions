# Increasing Decreasing String

**Difficulty:** Easy · **Source:** [LeetCode 1370](https://leetcode.com/problems/increasing-decreasing-string/)

## Problem

Repeatedly take the remaining letters in increasing order, one of each, then in decreasing order.

## Example

```text
input:  "aaaabbbbcccc"
output: "abccbaabccba"
```

## Approach

Keep counts and sweep the distinct letters forwards and backwards until all are used.

## Complexity

- Time: O(n * 26)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
