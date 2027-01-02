# Rectangle Area II

**Difficulty:** Hard · **Source:** [LeetCode 850](https://leetcode.com/problems/rectangle-area-ii/)

## Problem

Total area covered by possibly overlapping rectangles, modulo 1e9+7.

## Example

```text
input:  [[0, 0, 2, 2], [1, 0, 2, 3], [1, 0, 3, 1]]
output: 6
```

## Approach

Cut the plane into vertical strips at every x edge; in each strip **merge the y intervals** of the rectangles spanning it.

## Complexity

- Time: O(n^2 log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
