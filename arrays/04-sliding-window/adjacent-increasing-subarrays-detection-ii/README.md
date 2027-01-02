# Adjacent Increasing Subarrays Detection II

**Difficulty:** Medium · **Source:** [LeetCode 3350](https://leetcode.com/problems/adjacent-increasing-subarrays-detection-ii/)

## Problem

Longest length for which two adjacent strictly increasing subarrays exist.

## Example

```text
input:  [2, 5, 7, 8, 9, 2, 3, 4, 3, 1]
output: 3
```

## Approach

Either **split one run in half** or use two neighbouring runs.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
