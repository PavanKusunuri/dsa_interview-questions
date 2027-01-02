# Find All K-Distant Indices in an Array

**Difficulty:** Easy · **Source:** [LeetCode 2200](https://leetcode.com/problems/find-all-k-distant-indices-in-an-array/)

## Problem

All indices within distance `k` of some occurrence of `key`.

## Example

```text
input:  [3, 4, 9, 1, 3, 9, 5], 9, 1
output: [1, 2, 3, 4, 5, 6]
```

## Approach

Each occurrence adds a range; **start after the last index already added**.

## Complexity

- Time: O(n)
- Space: O(1) besides the output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
