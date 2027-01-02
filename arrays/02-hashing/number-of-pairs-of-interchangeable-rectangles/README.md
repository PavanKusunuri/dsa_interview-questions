# Number of Pairs of Interchangeable Rectangles

**Difficulty:** Medium · **Source:** [LeetCode 2001](https://leetcode.com/problems/number-of-pairs-of-interchangeable-rectangles/)

## Problem

Count pairs of rectangles with the same aspect ratio.

## Example

```text
input:  [[4, 8], [3, 6], [10, 20], [15, 30]]
output: 6
```

## Approach

Reduce each ratio by its **gcd** and count matches.

## Complexity

- Time: O(n log max)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
