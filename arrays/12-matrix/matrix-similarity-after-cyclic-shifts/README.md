# Matrix Similarity After Cyclic Shifts

**Difficulty:** Easy · **Source:** [LeetCode 2946](https://leetcode.com/problems/matrix-similarity-after-cyclic-shifts/)

## Problem

Is the matrix unchanged after rotating its rows `k` times?

## Example

```text
input:  [[1, 2, 3], [4, 5, 6], [7, 8, 9]], 4
output: false
```

## Approach

Each row must equal **itself shifted by `k`**; the direction does not matter for equality.

## Complexity

- Time: O(mn)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
