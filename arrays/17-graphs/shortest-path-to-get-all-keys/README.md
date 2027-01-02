# Shortest Path to Get All Keys

**Difficulty:** Hard · **Source:** [LeetCode 864](https://leetcode.com/problems/shortest-path-to-get-all-keys/)

## Problem

Fewest moves to collect every key in a grid with locked doors.

## Example

```text
input:  ["@.a..", "###.#", "b.A.B"]
output: 8
```

## Approach

**BFS over (cell, set of keys held)**, with the keys as a bitmask.

## Complexity

- Time: O(mn 2^k)
- Space: O(mn 2^k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
