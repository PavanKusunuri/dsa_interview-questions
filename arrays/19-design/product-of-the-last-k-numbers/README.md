# Product of the Last K Numbers

**Difficulty:** Medium · **Source:** [LeetCode 1352](https://leetcode.com/problems/product-of-the-last-k-numbers/)

## Problem

Report the product of the last `k` numbers of a stream.

## Example

```text
operations: ["ProductOfNumbers", "add", "add", "add", "add", "add", "get_product", "get_product", "get_product", "add", "get_product"]
arguments:  [[], [3], [0], [2], [5], [4], [2], [3], [4], [8], [2]]
results:    [null, null, null, null, null, null, 20, 40, 0, null, 32]
```

## Approach

Keep **prefix products since the last zero**; a window reaching past it is 0.

## Complexity

- Time: O(1) per call
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
