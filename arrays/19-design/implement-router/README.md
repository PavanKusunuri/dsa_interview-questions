# Implement Router

**Difficulty:** Medium · **Source:** [LeetCode 3508](https://leetcode.com/problems/implement-router/)

## Problem

A router that stores packets in arrival order and counts them by destination.

## Example

```text
operations: ["Router", "add_packet", "add_packet", "add_packet", "add_packet", "add_packet", "forward_packet", "add_packet", "get_count"]
arguments:  [[3], [1, 4, 90], [2, 5, 90], [1, 4, 90], [3, 5, 95], [4, 5, 105], [], [5, 2, 110], [5, 100, 110]]
results:    [null, true, true, false, true, true, [2, 5, 90], true, 1]
```

## Approach

A **FIFO queue and a duplicate set**, plus each destination's sorted timestamps for binary search.

## Complexity

- Time: O(log n) per call
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
