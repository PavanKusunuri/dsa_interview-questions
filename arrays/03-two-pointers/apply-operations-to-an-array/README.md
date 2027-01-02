# Apply Operations to an Array

**Difficulty:** Easy · **Source:** [LeetCode 2460](https://leetcode.com/problems/apply-operations-to-an-array/)

## Problem

Merge equal neighbours left to right, then move zeros to the end.

## Example

```text
input:  [1, 2, 2, 1, 1, 0]
output: [1, 4, 2, 0, 0, 0]
```

## Approach

**Apply the operations in order**, then compact the non-zero values.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
