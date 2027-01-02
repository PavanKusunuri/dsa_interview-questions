# Escape The Ghosts

**Difficulty:** Medium · **Source:** [LeetCode 789](https://leetcode.com/problems/escape-the-ghosts/)

## Problem

Can you reach the target before any ghost can?

## Example

```text
input:  [[1, 0], [0, 3]], [0, 1]
output: true
```

## Approach

A ghost can always wait at the target, so you need to be **strictly closer** to it than every ghost.

## Complexity

- Time: O(g)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
