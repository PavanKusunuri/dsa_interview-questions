# Check if Grid Satisfies Conditions

**Difficulty:** Easy · **Source:** [LeetCode 3142](https://leetcode.com/problems/check-if-grid-satisfies-conditions/)

## Problem

Is each column constant, with neighbouring columns different?

## Example

```text
input:  [[1, 0, 2], [1, 0, 2]]
output: true
```

## Approach

**Check every cell** against the one below and to the right.

## Complexity

- Time: O(mn)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
