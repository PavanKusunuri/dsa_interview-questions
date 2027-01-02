# Find Pattern in Infinite Stream I

**Difficulty:** Medium · **Source:** [LeetCode 3023](https://leetcode.com/problems/find-pattern-in-infinite-stream-i/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

A stream returns one bit at a time with `next()`. Return the start index of the first occurrence of the binary `pattern`.

## Example

```text
input:  [1, 1, 1, 0, 1, 1, 1], [0, 1]
output: 3
```

## Approach

**KMP** never re-reads the stream.

## Complexity

- Time: O(position + m)
- Space: O(m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
