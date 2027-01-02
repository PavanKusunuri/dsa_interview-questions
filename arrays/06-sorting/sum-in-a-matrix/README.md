# Sum in a Matrix

**Difficulty:** Medium · **Source:** [LeetCode 2679](https://leetcode.com/problems/sum-in-a-matrix/)

## Problem

Sum of the largest removed value in each round of removing row maxima.

## Example

```text
input:  [[7, 2, 1], [6, 4, 2], [6, 5, 3], [3, 2, 1]]
output: 15
```

## Approach

**Sort each row**, then take the maximum of every column.

## Complexity

- Time: O(mn log n)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
