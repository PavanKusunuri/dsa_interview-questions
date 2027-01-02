# Shortest Subarray With OR at Least K I

**Difficulty:** Easy · **Source:** [LeetCode 3095](https://leetcode.com/problems/shortest-subarray-with-or-at-least-k-i/)

## Problem

Shortest subarray whose OR reaches `k` (small input).

## Example

```text
input:  [1, 2, 3], 2
output: 1
```

## Approach

**Extend from every start** until the OR is large enough.

## Complexity

- Time: O(n^2)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
