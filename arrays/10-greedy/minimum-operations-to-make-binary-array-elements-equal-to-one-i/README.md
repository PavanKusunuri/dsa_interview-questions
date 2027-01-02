# Minimum Operations to Make Binary Array Elements Equal to One I

**Difficulty:** Medium · **Source:** [LeetCode 3191](https://leetcode.com/problems/minimum-operations-to-make-binary-array-elements-equal-to-one-i/)

## Problem

Fewest flips of three consecutive bits to get all ones.

## Example

```text
input:  [0, 1, 1, 1, 0, 0]
output: 3
```

## Approach

Scan left to right; a **zero forces a flip** starting there.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
