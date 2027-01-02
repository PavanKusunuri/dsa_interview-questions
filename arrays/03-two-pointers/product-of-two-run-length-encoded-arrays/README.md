# Product of Two Run-Length Encoded Arrays

**Difficulty:** Medium · **Source:** [LeetCode 1868](https://leetcode.com/problems/product-of-two-run-length-encoded-arrays/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Multiply two equal-length run-length encoded arrays element-wise and return the product, also encoded.

## Example

```text
input:  [[1, 3], [2, 3]], [[6, 3], [3, 3]]
output: [[6, 6]]
```

## Approach

**Two pointers** over the runs, merging equal neighbouring products.

## Complexity

- Time: O(m + n)
- Space: O(1) extra

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
