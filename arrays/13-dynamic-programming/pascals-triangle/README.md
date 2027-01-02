# Pascal's Triangle

**Difficulty:** Easy · **Source:** [LeetCode 118](https://leetcode.com/problems/pascals-triangle/)

## Problem

Return the first `numRows` rows of Pascal's triangle.

## Example

```text
input:  5
output: [[1], [1, 1], [1, 2, 1], [1, 3, 3, 1], [1, 4, 6, 4, 1]]
```

## Approach

Each row is the previous one **added to itself shifted by one**.

## Complexity

- Time: O(n^2)
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
