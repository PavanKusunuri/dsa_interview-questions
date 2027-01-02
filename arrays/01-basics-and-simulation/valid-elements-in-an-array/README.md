# Valid Elements in an Array

**Difficulty:** Easy · **Source:** [LeetCode 3912](https://leetcode.com/problems/valid-elements-in-an-array/)

## Problem

Elements larger than everything on one side.

## Example

```text
input:  [1, 2, 4, 2, 3, 2]
output: [1, 2, 4, 3, 2]
```

## Approach

Compare with the **prefix and suffix maxima**.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
