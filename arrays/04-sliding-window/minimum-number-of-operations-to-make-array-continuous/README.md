# Minimum Number of Operations to Make Array Continuous

**Difficulty:** Hard · **Source:** [LeetCode 2009](https://leetcode.com/problems/minimum-number-of-operations-to-make-array-continuous/)

## Problem

Fewest replacements to make the array a run of consecutive integers.

## Example

```text
input:  [4, 2, 5, 3]
output: 0
```

## Approach

Keep the most **distinct values that fit in a window** of width `n`.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
