# Design Circular Queue

**Difficulty:** Medium · **Source:** [LeetCode 622](https://leetcode.com/problems/design-circular-queue/)

## Problem

A fixed-capacity circular queue.

## Example

```text
operations: ["MyCircularQueue", "en_queue", "en_queue", "en_queue", "en_queue", "rear", "is_full", "de_queue", "en_queue", "rear"]
arguments:  [[3], [1], [2], [3], [4], [], [], [], [4], []]
results:    [null, true, true, true, false, 3, true, true, true, 4]
```

## Approach

A fixed array with a **head index and a size**; the tail is found with modular arithmetic.

## Complexity

- Time: O(1) per call
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
