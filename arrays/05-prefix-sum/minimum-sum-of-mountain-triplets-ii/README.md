# Minimum Sum of Mountain Triplets II

**Difficulty:** Medium · **Source:** [LeetCode 2909](https://leetcode.com/problems/minimum-sum-of-mountain-triplets-ii/)

## Problem

Smallest sum of a mountain triplet (large input).

## Example

```text
input:  [8, 6, 1, 5, 3]
output: 9
```

## Approach

For each middle element use the **smallest value before** and **after** it.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
