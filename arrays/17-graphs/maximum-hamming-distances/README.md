# Maximum Hamming Distances

**Difficulty:** Hard · **Source:** [LeetCode 3141](https://leetcode.com/problems/maximum-hamming-distances/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

For each `m`-bit number, return its largest Hamming distance to any other element of the array.

## Example

```text
input:  [9, 12, 9, 11], 4
output: [2, 3, 2, 3]
```

## Approach

The farthest element is closest to the **complement**: one multi-source BFS over the hypercube answers all.

## Complexity

- Time: O(m 2^m)
- Space: O(2^m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
