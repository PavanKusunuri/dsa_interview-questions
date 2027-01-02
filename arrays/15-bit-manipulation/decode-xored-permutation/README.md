# Decode XORed Permutation

**Difficulty:** Medium · **Source:** [LeetCode 1734](https://leetcode.com/problems/decode-xored-permutation/)

## Problem

Rebuild a permutation of 1 to `n` (n odd) from the XOR of neighbours.

## Example

```text
input:  [3, 1]
output: [1, 2, 3]
```

## Approach

The XOR of all values is known, and **every second code** covers all but the first value, which gives it.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
