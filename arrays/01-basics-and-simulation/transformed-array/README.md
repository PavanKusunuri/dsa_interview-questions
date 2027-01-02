# Transformed Array

**Difficulty:** Easy · **Source:** [LeetCode 3379](https://leetcode.com/problems/transformed-array/)

## Problem

Replace each element with the one its value points to around the circle.

## Example

```text
input:  [3, -2, 1, 1]
output: [1, 1, 1, 3]
```

## Approach

**Modular indexing** handles both directions.

## Complexity

- Time: O(n)
- Space: O(1) besides the output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
