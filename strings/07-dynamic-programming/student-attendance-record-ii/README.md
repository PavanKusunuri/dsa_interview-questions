# Student Attendance Record II

**Difficulty:** Hard · **Source:** [LeetCode 552](https://leetcode.com/problems/student-attendance-record-ii/)

## Problem

Count length-`n` records of `P`, `L`, `A` with fewer than 2 absences and never 3 lates in a row. Modulo 1e9+7.

## Example

```text
input:  2
output: 8
```

## Approach

A state machine with 6 states: (absences used 0/1, trailing lates 0/1/2). Advance `n` times:
- `P` resets lates
- `A` moves to one absence and resets lates
- `L` adds one late

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
