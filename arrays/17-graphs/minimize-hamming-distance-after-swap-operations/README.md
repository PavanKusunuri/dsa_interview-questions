# Minimize Hamming Distance After Swap Operations

**Difficulty:** Medium · **Source:** [LeetCode 1722](https://leetcode.com/problems/minimize-hamming-distance-after-swap-operations/)

## Problem

Fewest mismatches with `target` after swapping along allowed index pairs.

## Example

```text
input:  [1, 2, 3, 4], [2, 1, 4, 5], [[0, 1], [2, 3]]
output: 1
```

## Approach

Indices linked by swaps form **groups that can be permuted freely**: match values within each group.

## Complexity

- Time: O(n + s)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
