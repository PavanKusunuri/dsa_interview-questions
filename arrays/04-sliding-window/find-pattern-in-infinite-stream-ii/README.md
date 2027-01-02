# Find Pattern in Infinite Stream II

**Difficulty:** Hard · **Source:** [LeetCode 3037](https://leetcode.com/problems/find-pattern-in-infinite-stream-ii/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Find the first occurrence of a long binary `pattern` in a bit stream.

## Example

```text
input:  [1, 1, 1, 0, 1, 1, 1], [0, 1]
output: 3
```

## Approach

**KMP**: linear in the bits read, whatever the pattern length.

## Complexity

- Time: O(position + m)
- Space: O(m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
