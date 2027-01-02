# Employee Free Time

**Difficulty:** Hard · **Source:** [LeetCode 759](https://leetcode.com/problems/employee-free-time/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Given each employee's sorted busy intervals, return the finite intervals during which everyone is free.

## Example

```text
input:  [[[1, 2], [5, 6]], [[1, 3]], [[4, 10]]]
output: [[3, 4]]
```

## Approach

Merge all intervals in start order; any **gap** is common free time.

## Complexity

- Time: O(N log N)
- Space: O(N)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
