# Falling Squares

**Difficulty:** Hard · **Source:** [LeetCode 699](https://leetcode.com/problems/falling-squares/)

## Problem

After each square lands, report the tallest stack height.

## Example

```text
input:  [[1, 2], [2, 3], [6, 1]]
output: [2, 5, 5]
```

## Approach

A new square rests on the **highest earlier square it overlaps**.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
