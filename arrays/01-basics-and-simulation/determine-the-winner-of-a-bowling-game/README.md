# Determine the Winner of a Bowling Game

**Difficulty:** Easy · **Source:** [LeetCode 2660](https://leetcode.com/problems/determine-the-winner-of-a-bowling-game/)

## Problem

Which bowling player wins when a recent strike doubles a turn.

## Example

```text
input:  [5, 10, 3, 2], [6, 5, 7, 3]
output: 1
```

## Approach

**Score both** by looking back two turns.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
