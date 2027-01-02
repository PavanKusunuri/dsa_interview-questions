# Peeking Iterator

**Difficulty:** Medium · **Source:** [LeetCode 284](https://leetcode.com/problems/peeking-iterator/)

## Problem

An iterator wrapper that also supports `peek`.

## Example

```text
operations: ["PeekingIterator", "next", "peek", "next", "next", "has_next"]
arguments:  [[[1, 2, 3]], [], [], [], [], []]
results:    [null, 1, 2, 2, 3, false]
```

## Approach

Always **hold the next value in advance**, so peeking just returns it.

## Complexity

- Time: O(1) per call
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
