# Shuffle an Array

**Difficulty:** Medium · **Source:** [LeetCode 384](https://leetcode.com/problems/shuffle-an-array/)

## Problem

Shuffle an array uniformly, and reset it on request.

## Example

```text
operations: ["Solution", "reset", "shuffle", "reset"]
arguments:  [[[7]], [], [], []]
results:    [null, [7], [7], [7]]
```

## Approach

**Fisher-Yates:** swap each position with a random position at or before it.

## Complexity

- Time: O(n) per call
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
