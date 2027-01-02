# Zigzag Iterator

**Difficulty:** Medium · **Source:** [LeetCode 281](https://leetcode.com/problems/zigzag-iterator/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Design an iterator that returns elements of two lists alternately, continuing with the longer one once the other runs out.

## Example

```text
operations: ["ZigzagIterator", "next", "next", "next", "next", "next", "next", "has_next"]
arguments:  [[[1, 2], [3, 4, 5, 6]], [], [], [], [], [], [], []]
results:    [null, 1, 3, 2, 4, 5, 6, false]
```

## Approach

Keep a **queue of (list, position)** pairs and rotate it.

## Complexity

- Time: O(1)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
