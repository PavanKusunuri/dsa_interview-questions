# Maximum Score Of Spliced Array

**Difficulty:** Hard · **Source:** [LeetCode 2321](https://leetcode.com/problems/maximum-score-of-spliced-array/)

## Problem

Best larger sum after swapping one same-position subarray between two arrays.

## Example

```text
input:  [60, 60, 60], [10, 90, 10]
output: 210
```

## Approach

A swap changes a sum by the subarray of differences: **Kadane** in both directions.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
