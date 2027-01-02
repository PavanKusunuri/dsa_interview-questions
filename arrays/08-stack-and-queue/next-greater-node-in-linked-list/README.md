# Next Greater Node In Linked List

**Difficulty:** Medium · **Source:** [LeetCode 1019](https://leetcode.com/problems/next-greater-node-in-linked-list/)

## Problem

For each list node, the next strictly larger value, or 0.

## Example

```text
input:  [2, 1, 5]
output: [5, 5, 0]
```

## Approach

A **monotonic stack** of positions still waiting for a larger value.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
