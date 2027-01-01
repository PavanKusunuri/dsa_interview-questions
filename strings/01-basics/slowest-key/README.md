# Slowest Key

**Difficulty:** Easy · **Source:** [LeetCode 1629](https://leetcode.com/problems/slowest-key/)

## Problem

Given release times, find the key held longest; break ties by the larger letter.

## Example

```text
input:  [9, 29, 49, 50], "cbcd"
output: "c"
```

## Approach

Duration is the difference between consecutive release times.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
