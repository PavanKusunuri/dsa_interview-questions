# Snapshot Array

**Difficulty:** Medium · **Source:** [LeetCode 1146](https://leetcode.com/problems/snapshot-array/)

## Problem

An array with snapshots that can be read back later.

## Example

```text
operations: ["SnapshotArray", "set", "snap", "set", "get"]
arguments:  [[3], [0, 5], [], [0, 6], [0, 0]]
results:    [null, null, 0, null, 5]
```

## Approach

Store for each index its **history of (snapshot, value)** and binary search it.

## Complexity

- Time: O(log s) per get
- Space: O(changes)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
