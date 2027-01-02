# Largest Element in an Array after Merge Operations

**Difficulty:** Medium · **Source:** [LeetCode 2789](https://leetcode.com/problems/largest-element-in-an-array-after-merge-operations/)

## Problem

Largest element obtainable by merging a value into a right neighbour at least as big.

## Example

```text
input:  [2, 3, 7, 9, 3]
output: 21
```

## Approach

**Merge from the right**: absorb the left value whenever it is not larger than the running sum.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
