# Minimum Increase to Maximize Special Indices

**Difficulty:** Medium · **Source:** [LeetCode 3891](https://leetcode.com/problems/minimum-increase-to-maximize-special-indices/)

## Problem

Fewest increments for the most peaks.

## Example

```text
input:  [1, 2, 2]
output: 1
```

## Approach

Peaks cannot touch; with an even length, **one gap may shift** the peak positions by one.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
