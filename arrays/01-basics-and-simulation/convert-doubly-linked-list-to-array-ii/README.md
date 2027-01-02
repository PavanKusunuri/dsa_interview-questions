# Convert Doubly Linked List to Array II

**Difficulty:** Medium · **Source:** [LeetCode 3294](https://leetcode.com/problems/convert-doubly-linked-list-to-array-ii/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Return the whole doubly linked list, given any one of its nodes.

## Example

```text
input:  {"values": [1, 2, 3, 4, 5], "start": 2}
output: [1, 2, 3, 4, 5]
```

## Approach

**Walk back to the head**, then forward.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
