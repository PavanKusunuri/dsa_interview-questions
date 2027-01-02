# Build a Matrix With Conditions

**Difficulty:** Hard · **Source:** [LeetCode 2392](https://leetcode.com/problems/build-a-matrix-with-conditions/)

## Problem

Place 1 to `k` in a matrix respecting above and left-of rules.

## Example

```text
input:  3, [[1, 2], [3, 2]], [[2, 1], [3, 2]]
output: [[3, 0, 0], [0, 0, 1], [0, 2, 0]]   (other answers may also be valid)
```

## Approach

Rows and columns are independent: **topologically sort** each set of rules.

## Complexity

- Time: O(k^2 + e)
- Space: O(k^2 + e)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
