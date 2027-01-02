# Design a Stack With Increment Operation

**Difficulty:** Medium · **Source:** [LeetCode 1381](https://leetcode.com/problems/design-a-stack-with-increment-operation/)

## Problem

A bounded stack that can add a value to its bottom `k` elements.

## Example

```text
operations: ["CustomStack", "push", "push", "pop", "push", "push", "push", "increment", "increment", "pop", "pop", "pop", "pop"]
arguments:  [[3], [1], [2], [], [2], [3], [4], [5, 100], [2, 100], [], [], [], []]
results:    [null, null, null, 2, null, null, null, null, null, 103, 202, 201, -1]
```

## Approach

**Lazy increments**: record the addition at position `k - 1` and pass it down when popping.

## Complexity

- Time: O(1) per call
- Space: O(maxSize)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
