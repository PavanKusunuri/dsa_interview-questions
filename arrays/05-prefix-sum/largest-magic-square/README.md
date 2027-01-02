# Largest Magic Square

**Difficulty:** Medium · **Source:** [LeetCode 1895](https://leetcode.com/problems/largest-magic-square/)

## Problem

Side of the largest square whose rows, columns and diagonals share one sum.

## Example

```text
input:  [[7, 1, 4, 5, 6], [2, 5, 1, 6, 4], [1, 5, 4, 3, 2], [1, 2, 7, 3, 4]]
output: 3
```

## Approach

**Row and column prefix sums**; test squares from the largest size down.

## Complexity

- Time: O(mn s^2)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
