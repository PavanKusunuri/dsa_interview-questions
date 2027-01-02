# Distant Barcodes

**Difficulty:** Medium · **Source:** [LeetCode 1054](https://leetcode.com/problems/distant-barcodes/)

## Problem

Rearrange so that no two neighbours are equal.

## Example

```text
input:  [1, 1, 1, 2, 2, 2]
output: [1, 2, 1, 2, 1, 2]   (other answers may also be valid)
```

## Approach

Place values by **descending frequency** into the even positions, then the odd ones.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
