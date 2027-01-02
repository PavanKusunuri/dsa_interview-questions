# Trionic Array I

**Difficulty:** Easy · **Source:** [LeetCode 3637](https://leetcode.com/problems/trionic-array-i/)

## Problem

Is the array up, then down, then up?

## Example

```text
input:  [1, 3, 5, 4, 2, 6]
output: true
```

## Approach

**Walk the three runs** in turn; each must move and the last must reach the end.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
