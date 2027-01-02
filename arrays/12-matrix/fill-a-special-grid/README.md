# Fill a Special Grid

**Difficulty:** Medium · **Source:** [LeetCode 3537](https://leetcode.com/problems/fill-a-special-grid/)

## Problem

Fill a square so its quadrants increase clockwise from the top-right, recursively.

## Example

```text
input:  0
output: [[0]]
```

## Approach

Build from the **half-size grid**, offsetting each quadrant by a multiple of its size.

## Complexity

- Time: O(4^n)
- Space: O(4^n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
