# Zero Array Transformation I

**Difficulty:** Medium · **Source:** [LeetCode 3355](https://leetcode.com/problems/zero-array-transformation-i/)

## Problem

Can the range decrements bring every element to zero?

## Example

```text
input:  [1, 0, 1], [[0, 2]]
output: true
```

## Approach

Each index just needs **enough covering queries**: difference array.

## Complexity

- Time: O(n + q)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
