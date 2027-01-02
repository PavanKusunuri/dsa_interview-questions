# Decode XORed Array

**Difficulty:** Easy · **Source:** [LeetCode 1720](https://leetcode.com/problems/decode-xored-array/)

## Problem

Rebuild an array from the XOR of neighbours and its first value.

## Example

```text
input:  [1, 2, 3], 1
output: [1, 0, 2, 1]
```

## Approach

**XOR undoes itself**, so each element is the previous one XOR the code.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
