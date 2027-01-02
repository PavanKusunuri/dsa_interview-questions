# Minimum Operations to Maximize Last Elements in Arrays

**Difficulty:** Medium · **Source:** [LeetCode 2934](https://leetcode.com/problems/minimum-operations-to-maximize-last-elements-in-arrays/)

## Problem

Fewest index swaps so both arrays end with their maximum.

## Example

```text
input:  [1, 2, 7], [4, 5, 3]
output: 1
```

## Approach

Try **both choices for the last position**, then each other index is forced.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
