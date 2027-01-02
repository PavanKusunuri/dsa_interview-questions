# Separate Squares I

**Difficulty:** Medium · **Source:** [LeetCode 3453](https://leetcode.com/problems/separate-squares-i/)

## Problem

Height of the horizontal line splitting the summed square areas in half.

## Example

```text
input:  [[0, 0, 1], [2, 2, 1]]
output: 1.0
```

## Approach

**Sweep the edges**: between events the area grows linearly with the total width of active squares.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
