# Find Sorted Submatrices With Maximum Element at Most K

**Difficulty:** Hard · **Source:** [LeetCode 3359](https://leetcode.com/problems/find-sorted-submatrices-with-maximum-element-at-most-k/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Count submatrices whose maximum is at most `k` and whose every row is non-increasing.

## Example

```text
input:  [[4, 3, 2, 1], [8, 7, 6, 1]], 3
output: 8
```

## Approach

For each cell record the **valid row width ending there**, then count with a monotonic stack down each column.

## Complexity

- Time: O(mn)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
