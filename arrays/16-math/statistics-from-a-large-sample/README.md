# Statistics from a Large Sample

**Difficulty:** Medium · **Source:** [LeetCode 1093](https://leetcode.com/problems/statistics-from-a-large-sample/)

## Problem

Minimum, maximum, mean, median and mode of a sample given as value counts.

## Example

```text
input:  [0, 1, 3, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, ...
output: [1.0, 3.0, 2.375, 2.5, 3.0]
```

## Approach

Walk the counts once; find the **median positions** with running totals.

## Complexity

- Time: O(256)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
