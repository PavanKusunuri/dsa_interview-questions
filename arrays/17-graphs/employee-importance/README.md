# Employee Importance

**Difficulty:** Medium · **Source:** [LeetCode 690](https://leetcode.com/problems/employee-importance/)

## Problem

Total importance of an employee and everyone below them. Employees are `[id, importance, subordinates]`.

## Example

```text
input:  [[1, 5, [2, 3]], [2, 3, []], [3, 3, []]], 1
output: 11
```

## Approach

Index by id and **walk the reporting tree**.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
