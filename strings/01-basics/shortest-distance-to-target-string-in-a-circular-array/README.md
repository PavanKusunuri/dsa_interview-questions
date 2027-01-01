# Nearest Target in a Circular Array

**Difficulty:** Easy · **Source:** [LeetCode 2515](https://leetcode.com/problems/shortest-distance-to-target-string-in-a-circular-array/)

## Problem

From `start_index`, how few steps (either direction) reach `target`? Return -1 if absent.

## Example

```text
input:  ["hello", "i", "am", "leetcode", "hello"], "hello", 1
output: 1
```

## Approach

For each match take the shorter way around.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
