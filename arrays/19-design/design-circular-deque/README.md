# Design Circular Deque

**Difficulty:** Medium · **Source:** [LeetCode 641](https://leetcode.com/problems/design-circular-deque/)

## Problem

A fixed-capacity double-ended queue.

## Example

```text
operations: ["MyCircularDeque", "insert_last", "insert_last", "insert_front", "insert_front", "get_rear", "is_full", "delete_last", "insert_front", "get_front"]
arguments:  [[3], [1], [2], [3], [4], [], [], [], [4], []]
results:    [null, true, true, true, false, 2, true, true, true, 4]
```

## Approach

A circular buffer with a **head index and a size**; both ends move with modular arithmetic.

## Complexity

- Time: O(1) per call
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
