# Find in Mountain Array

**Difficulty:** Hard · **Source:** [LeetCode 1095](https://leetcode.com/problems/find-in-mountain-array/)

## Problem

Find the first index of a target in a mountain array, with few reads.

## Example

```text
input:  [1, 2, 3, 4, 5, 3, 1], 3
output: 2
```

## Approach

Binary search for the **peak**, then for the target on the rising side and, failing that, on the falling side.

## Complexity

- Time: O(log n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
