# Merge Triplets to Form Target Triplet

**Difficulty:** Medium · **Source:** [LeetCode 1899](https://leetcode.com/problems/merge-triplets-to-form-target-triplet/)

## Problem

Can element-wise maxima of some triplets produce the target?

## Example

```text
input:  [[2, 5, 3], [1, 8, 4], [1, 7, 5]], [2, 7, 5]
output: true
```

## Approach

Only triplets **not exceeding the target anywhere** may be used; together they must reach every component.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
