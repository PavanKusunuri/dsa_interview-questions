# Hash a String in Blocks

**Difficulty:** Medium · **Source:** [LeetCode 3271](https://leetcode.com/problems/hash-divided-string/)

## Problem

Each block of `k` letters becomes one letter: the sum of their alphabet indices mod 26.

## Example

```text
input:  "abcd", 2
output: "bf"
```

## Approach

Process block by block.

## Complexity

- Time: O(n)
- Space: O(n / k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
