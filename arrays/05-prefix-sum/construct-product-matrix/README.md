# Construct Product Matrix

**Difficulty:** Medium · **Source:** [LeetCode 2906](https://leetcode.com/problems/construct-product-matrix/)

## Problem

Each cell becomes the product of all other cells, modulo 12345.

## Example

```text
input:  [[1, 2], [3, 4]]
output: [[24, 12], [8, 6]]
```

## Approach

Multiply a **prefix product** and a **suffix product** over the flattened grid; no division needed.

## Complexity

- Time: O(mn)
- Space: O(1) besides the output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
