# Meeting Rooms III

**Difficulty:** Hard · **Source:** [LeetCode 2402](https://leetcode.com/problems/meeting-rooms-iii/)

## Problem

Which room hosts the most meetings when late ones wait?

## Example

```text
input:  2, [[0, 10], [1, 5], [2, 7], [3, 4]]
output: 0
```

## Approach

Two heaps: **free rooms by number** and busy rooms by finishing time.

## Complexity

- Time: O(m log m + m log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
