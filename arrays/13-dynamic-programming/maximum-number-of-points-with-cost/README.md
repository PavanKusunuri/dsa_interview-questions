# Maximum Number of Points with Cost

**Difficulty:** Medium · **Source:** [LeetCode 1937](https://leetcode.com/problems/maximum-number-of-points-with-cost/)

## Problem

Pick one cell per row, paying for horizontal movement. Maximise.

## Example

```text
input:  [[1, 2, 3], [1, 5, 1], [3, 1, 1]]
output: 9
```

## Approach

Row DP where **a left-to-right and right-to-left sweep** give the best predecessor for every column.

## Complexity

- Time: O(mn)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
