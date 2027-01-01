# Time Based Key-Value Store

**Difficulty:** Medium · **Source:** [LeetCode 981](https://leetcode.com/problems/time-based-key-value-store/)

## Problem

`set(key, value, timestamp)` and `get(key, timestamp)`, returning the latest value at or before that time. Set timestamps only increase.

## Example

```text
operations: ["TimeMap", "set", "get", "get", "set", "get", "get", "get"]
arguments:  [[], ["foo", "bar", 1], ["foo", 1], ["foo", 3], ["foo", "bar2", 4], ["foo", 4], ["foo", 5], ["foo", 0]]
results:    [null, null, "bar", "bar", null, "bar2", "bar2", ""]
```

## Approach

Each key holds a list that is already sorted by time, so **binary search** for the last entry not after the query.

## Complexity

- Time: O(1) set, O(log n) get
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
