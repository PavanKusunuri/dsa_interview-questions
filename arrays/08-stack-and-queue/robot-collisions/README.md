# Robot Collisions

**Difficulty:** Hard · **Source:** [LeetCode 2751](https://leetcode.com/problems/robot-collisions/)

## Problem

Healths of the robots left after all head-on collisions.

## Example

```text
input:  [5, 4, 3, 2, 1], [2, 17, 9, 15, 10], "RRRRR"
output: [2, 17, 9, 15, 10]
```

## Approach

Sweep by position with a **stack of right-moving robots**; each left-mover fights the top.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
