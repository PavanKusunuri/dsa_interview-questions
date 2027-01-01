# Substring XOR Queries

**Difficulty:** Medium · **Source:** [LeetCode 2564](https://leetcode.com/problems/substring-xor-queries/)

## Problem

For each `[first, second]`, find the shortest (then leftmost) substring whose value XOR `first` equals `second`.

## Example

```text
input:  "101101", [[0, 5], [1, 2]]
output: [[0, 2], [2, 3]]
```

## Approach

The wanted value is `first ^ second`, under 2^30. Record every substring of **up to 30 bits** once.

## Complexity

- Time: O(30 * n + q)
- Space: O(30 * n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
