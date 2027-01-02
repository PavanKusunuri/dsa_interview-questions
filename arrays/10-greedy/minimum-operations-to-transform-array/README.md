# Minimum Operations to Transform Array

**Difficulty:** Medium · **Source:** [LeetCode 3724](https://leetcode.com/problems/minimum-operations-to-transform-array/)

## Problem

Fewest operations to build the target, including one append.

## Example

```text
input:  [2, 8], [1, 7, 3]
output: 4
```

## Approach

Fix each element directly; append the one whose **path passes closest** to the extra target.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
