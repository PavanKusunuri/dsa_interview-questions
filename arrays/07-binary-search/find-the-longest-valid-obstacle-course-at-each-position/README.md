# Find the Longest Valid Obstacle Course at Each Position

**Difficulty:** Hard · **Source:** [LeetCode 1964](https://leetcode.com/problems/find-the-longest-valid-obstacle-course-at-each-position/)

## Problem

Longest non-decreasing subsequence ending at each position.

## Example

```text
input:  [1, 2, 3, 2]
output: [1, 2, 3, 3]
```

## Approach

The patience-sorting **tails array with binary search**, allowing equal values.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
