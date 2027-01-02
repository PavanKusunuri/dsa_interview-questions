# Count the Number of Fair Pairs

**Difficulty:** Medium · **Source:** [LeetCode 2563](https://leetcode.com/problems/count-the-number-of-fair-pairs/)

## Problem

Count pairs whose sum lies within a range.

## Example

```text
input:  [0, 1, 7, 4, 4, 5], 3, 6
output: 6
```

## Approach

Sort, count pairs **below a limit** with two pointers, and subtract two such counts.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
