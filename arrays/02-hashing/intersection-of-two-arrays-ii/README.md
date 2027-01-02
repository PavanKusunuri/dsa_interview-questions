# Intersection of Two Arrays II

**Difficulty:** Easy · **Source:** [LeetCode 350](https://leetcode.com/problems/intersection-of-two-arrays-ii/)

## Problem

Common values, each repeated as often as it appears in both arrays.

## Example

```text
input:  [1, 2, 2, 1], [2, 2]
output: [2, 2]
```

## Approach

Count one array and **use up a count** for each match in the other.

## Complexity

- Time: O(n + m)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
