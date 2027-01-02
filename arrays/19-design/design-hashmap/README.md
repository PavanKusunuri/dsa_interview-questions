# Design HashMap

**Difficulty:** Easy · **Source:** [LeetCode 706](https://leetcode.com/problems/design-hashmap/)

## Problem

A hash map without the built-in one.

## Example

```text
operations: ["MyHashMap", "put", "put", "get", "get", "put", "get", "remove", "get"]
arguments:  [[], [1, 1], [2, 2], [1], [3], [2, 1], [2], [2], [2]]
results:    [null, null, null, 1, -1, null, 1, null, -1]
```

## Approach

**Separate chaining** with `[key, value]` pairs in each bucket.

## Complexity

- Time: O(1) average
- Space: O(n + buckets)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
