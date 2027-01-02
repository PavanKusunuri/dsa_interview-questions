# Peak Index in a Mountain Array

**Difficulty:** Medium · **Source:** [LeetCode 852](https://leetcode.com/problems/peak-index-in-a-mountain-array/)

## Problem

Find the index of the top of a mountain array in logarithmic time.

## Example

```text
input:  [0, 1, 0]
output: 1
```

## Approach

Binary search for the first position where the next value is **smaller**.

## Complexity

- Time: O(log n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
