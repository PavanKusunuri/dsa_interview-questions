# Magic Squares In Grid

**Difficulty:** Medium · **Source:** [LeetCode 840](https://leetcode.com/problems/magic-squares-in-grid/)

## Problem

Count 3x3 subgrids that are magic squares of the digits 1 to 9.

## Example

```text
input:  [[4, 3, 8, 4], [9, 5, 1, 9], [2, 7, 6, 2]]
output: 1
```

## Approach

The centre must be 5; then check the **digits and all eight line sums**.

## Complexity

- Time: O(mn)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
