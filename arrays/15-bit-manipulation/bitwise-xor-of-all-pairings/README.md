# Bitwise XOR of All Pairings

**Difficulty:** Medium · **Source:** [LeetCode 2425](https://leetcode.com/problems/bitwise-xor-of-all-pairings/)

## Problem

XOR of the XORs of all pairs from two arrays.

## Example

```text
input:  [2, 1, 3], [10, 2, 5, 0]
output: 13
```

## Approach

Each element appears as often as the **other array's length**, so only odd lengths matter.

## Complexity

- Time: O(n + m)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
