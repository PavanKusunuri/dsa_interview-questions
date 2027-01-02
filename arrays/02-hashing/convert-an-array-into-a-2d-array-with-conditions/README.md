# Convert an Array Into a 2D Array With Conditions

**Difficulty:** Medium · **Source:** [LeetCode 2610](https://leetcode.com/problems/convert-an-array-into-a-2d-array-with-conditions/)

## Problem

Split the values into the fewest rows, each with distinct values.

## Example

```text
input:  [1, 3, 4, 1, 2, 3, 1]
output: [[1, 3, 4, 2], [1, 3], [1]]
```

## Approach

The `c`-th copy of a value goes into **row `c`**.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
