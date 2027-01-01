# High-Access Employees

**Difficulty:** Medium · **Source:** [LeetCode 2933](https://leetcode.com/problems/high-access-employees/)

## Problem

Find employees with at least three accesses less than an hour apart. Times are `HHMM`.

## Example

```text
input:  [["a", "0549"], ["b", "0457"], ["a", "0532"], ["a", "0621"], ["b", "0540"]]
output: ["a"]
```

## Approach

Group, sort, and compare each time with the one two places earlier.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
