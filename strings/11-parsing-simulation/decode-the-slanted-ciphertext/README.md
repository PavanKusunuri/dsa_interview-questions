# Decode a Slanted Cipher

**Difficulty:** Medium · **Source:** [LeetCode 2075](https://leetcode.com/problems/decode-the-slanted-ciphertext/)

## Problem

Text was written diagonally into a grid with `rows` rows and read row by row. Recover it.

## Example

```text
input:  "ch   ie   pr", 3
output: "cipher"
```

## Approach

Walk each diagonal starting in the top row, then trim trailing spaces.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
