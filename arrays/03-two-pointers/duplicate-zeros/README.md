# Duplicate Zeros

**Difficulty:** Easy · **Source:** [LeetCode 1089](https://leetcode.com/problems/duplicate-zeros/)

## Problem

Duplicate every zero in place, dropping what falls off the end.

## Example

```text
input:      [1, 0, 2, 3, 0, 4, 5, 0]
after call: [1, 0, 0, 2, 3, 0, 0, 4]
```

## Approach

Count the zeros, then **copy from the back** using a write position that may lie past the end.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
