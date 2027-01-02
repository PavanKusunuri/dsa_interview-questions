# Minimum Number of Operations to Satisfy Conditions

**Difficulty:** Medium · **Source:** [LeetCode 3122](https://leetcode.com/problems/minimum-number-of-operations-to-satisfy-conditions/)

## Problem

Fewest changes so columns are uniform and neighbouring columns differ.

## Example

```text
input:  [[1, 0, 2], [1, 0, 2]]
output: 0
```

## Approach

DP over columns by **chosen digit**, excluding the digit of the previous column.

## Complexity

- Time: O(mn + 100n)
- Space: O(10)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
