# Delivering Boxes from Storage to Ports

**Difficulty:** Hard · **Source:** [LeetCode 1687](https://leetcode.com/problems/delivering-boxes-from-storage-to-ports/)

## Problem

Fewest trips to deliver boxes in order with limits on count and weight per load.

## Example

```text
input:  [[1, 1], [2, 1], [1, 1]], 2, 3, 3
output: 4
```

## Approach

DP over prefixes: a load costs `2 + port changes inside it`. A **monotonic deque** holds the best place to start the last load.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
