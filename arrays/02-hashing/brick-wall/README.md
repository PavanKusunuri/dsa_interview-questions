# Brick Wall

**Difficulty:** Medium · **Source:** [LeetCode 554](https://leetcode.com/problems/brick-wall/)

## Problem

Draw a vertical line through a brick wall crossing the fewest bricks.

## Example

```text
input:  [[1, 2, 2, 1], [3, 1, 2], [1, 3, 2], [2, 4], [3, 1, 2], [1, 3, 1, 1]]
output: 2
```

## Approach

Count how often each **edge position** occurs; the line goes through the most common one.

## Complexity

- Time: O(total bricks)
- Space: O(width positions)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
