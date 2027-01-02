# RLE Iterator

**Difficulty:** Medium · **Source:** [LeetCode 900](https://leetcode.com/problems/rle-iterator/)

## Problem

Iterate over a run-length encoded sequence, consuming `n` items at a time.

## Example

```text
operations: ["RLEIterator", "next", "next", "next", "next"]
arguments:  [[[3, 8, 0, 9, 2, 5]], [2], [1], [1], [2]]
results:    [null, 8, 8, 5, -1]
```

## Approach

Keep a pointer to the **current run** and subtract from its count.

## Complexity

- Time: O(runs) total
- Space: O(runs)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
