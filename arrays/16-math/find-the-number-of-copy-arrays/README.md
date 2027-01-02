# Find the Number of Copy Arrays

**Difficulty:** Medium · **Source:** [LeetCode 3468](https://leetcode.com/problems/find-the-number-of-copy-arrays/)

## Problem

Count arrays with the same differences that stay within the bounds.

## Example

```text
input:  [1, 2, 3, 4], [[1, 2], [2, 3], [3, 4], [4, 5]]
output: 2
```

## Approach

Only the shift is free: **intersect the allowed shift ranges**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
