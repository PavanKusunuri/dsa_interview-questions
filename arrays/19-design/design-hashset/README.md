# Design HashSet

**Difficulty:** Easy · **Source:** [LeetCode 705](https://leetcode.com/problems/design-hashset/)

## Problem

A hash set without the built-in one.

## Example

```text
operations: ["MyHashSet", "add", "add", "contains", "contains", "add", "contains", "remove", "contains"]
arguments:  [[], [1], [2], [1], [3], [2], [2], [2], [2]]
results:    [null, null, null, true, false, null, true, null, false]
```

## Approach

**Separate chaining:** a fixed number of buckets, each a short list.

## Complexity

- Time: O(1) average
- Space: O(n + buckets)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
