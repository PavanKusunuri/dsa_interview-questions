# Count Increasing Quadruplets

**Difficulty:** Hard · **Source:** [LeetCode 2552](https://leetcode.com/problems/count-increasing-quadruplets/)

## Problem

Count increasing quadruples in the pattern 1, 3, 2, 4.

## Example

```text
input:  [1, 3, 2, 4, 5]
output: 2
```

## Approach

Sweep the last element, keeping for each `j` the number of **132 patterns** that use it as the middle peak.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
