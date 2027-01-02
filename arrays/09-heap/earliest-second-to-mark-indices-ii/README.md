# Earliest Second to Mark Indices II

**Difficulty:** Hard · **Source:** [LeetCode 3049](https://leetcode.com/problems/earliest-second-to-mark-indices-ii/)

## Problem

Earliest second to mark all indices when a value may also be overwritten.

## Example

```text
input:  [3, 2, 3], [1, 3, 2, 2, 2, 2, 3]
output: 6
```

## Approach

**Binary search the time**; scan backwards, overwriting at first occurrences and evicting the cheapest from a min-heap when short of marking seconds.

## Complexity

- Time: O(m log^2 m)
- Space: O(n + m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
