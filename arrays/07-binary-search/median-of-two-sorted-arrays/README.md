# Median of Two Sorted Arrays

**Difficulty:** Hard · **Source:** [LeetCode 4](https://leetcode.com/problems/median-of-two-sorted-arrays/)

## Problem

Median of two sorted arrays in logarithmic time.

## Example

```text
input:  [1, 3], [2]
output: 2.0
```

## Approach

**Binary search the cut** in the shorter array so that the left halves of both hold half the elements and are all no larger than the right halves.

## Complexity

- Time: O(log min(m, n))
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
