# Number of Increasing Paths in a Grid

**Difficulty:** Hard · **Source:** [LeetCode 2328](https://leetcode.com/problems/number-of-increasing-paths-in-a-grid/)

## Problem

Count strictly increasing paths in a grid.

## Example

```text
input:  [[1, 1], [3, 4]]
output: 8
```

## Approach

Process cells **from smallest to largest value**; a cell's count is one plus its smaller neighbours' counts.

## Complexity

- Time: O(mn log(mn))
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
