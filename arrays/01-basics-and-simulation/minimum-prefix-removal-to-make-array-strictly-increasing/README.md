# Minimum Prefix Removal to Make Array Strictly Increasing

**Difficulty:** Medium · **Source:** [LeetCode 3818](https://leetcode.com/problems/minimum-prefix-removal-to-make-array-strictly-increasing/)

## Problem

Shortest prefix to remove so the rest strictly increases.

## Example

```text
input:  [1, -1, 2, 3, 3, 4, 5]
output: 4
```

## Approach

**Walk back** from the end while the order holds.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
