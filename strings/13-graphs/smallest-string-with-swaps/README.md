# Smallest String With Swaps

**Difficulty:** Medium · **Source:** [LeetCode 1202](https://leetcode.com/problems/smallest-string-with-swaps/)

## Problem

Index pairs may be swapped any number of times. Return the smallest string.

## Example

```text
input:  "dcab", [[0, 3], [1, 2]]
output: "bacd"
```

## Approach

Indices connected by pairs can be permuted freely. Find the components with Union-Find, then sort each component's letters into its positions.

## Complexity

- Time: O(n log n + p)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
