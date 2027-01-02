# Alien Dictionary

**Difficulty:** Hard · **Source:** [LeetCode 269](https://leetcode.com/problems/alien-dictionary/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Words are sorted in an unknown alphabet. Return a valid letter order, or `""` if impossible.

## Example

```text
input:  ["wrt", "wrf", "er", "ett", "rftt"]
output: "wertf"
```

## Approach

Each adjacent pair of words yields at most one edge: the first differing letters. Then **topologically sort**.

Two traps: a longer word before its own prefix is invalid, and a cycle means no order exists.

## Complexity

- Time: O(total characters)
- Space: O(1), at most 26 nodes

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
