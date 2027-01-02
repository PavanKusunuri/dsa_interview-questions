# Cheapest Way to Equalise Two Binary Strings

**Difficulty:** Medium · **Source:** [LeetCode 3800](https://leetcode.com/problems/minimum-cost-to-make-two-binary-strings-equal/)

## Problem

Make two binary strings equal. You may flip a bit, swap two bits inside one string, or swap the two bits at one index, each at its own cost.

## Example

```text
input:  "01000", "10111", 10, 2, 2
output: 16
```

## Approach

Only mismatched positions matter, and they come in two types: `0/1` and `1/0`. **Opposite** types are fixed together by one swap (or two flips). Two of the **same** type need a cross swap plus a swap (or two flips). A leftover one is flipped.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
