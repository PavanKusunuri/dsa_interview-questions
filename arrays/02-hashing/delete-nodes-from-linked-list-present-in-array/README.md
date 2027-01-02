# Delete Nodes From Linked List Present in Array

**Difficulty:** Medium · **Source:** [LeetCode 3217](https://leetcode.com/problems/delete-nodes-from-linked-list-present-in-array/)

## Problem

Delete from a linked list every node whose value is in `nums`.

## Example

```text
input:  [1, 2, 3], [1, 2, 3, 4, 5]
output: [4, 5]
```

## Approach

Put the values in a set and **unlink matching nodes** in one pass.

## Complexity

- Time: O(n + m)
- Space: O(m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
