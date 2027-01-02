# Count Special Quadruplets

**Difficulty:** Easy · **Source:** [LeetCode 1995](https://leetcode.com/problems/count-special-quadruplets/)

## Problem

Count index quadruples where three elements sum to a later fourth.

## Example

```text
input:  [1, 2, 3, 6]
output: 1
```

## Approach

Rewrite as `a + b = d - c` and sweep the split point, **counting differences** on the right.

## Complexity

- Time: O(n^2)
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
