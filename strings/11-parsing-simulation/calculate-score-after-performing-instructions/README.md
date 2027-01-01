# Score of a Jump Program

**Difficulty:** Medium · **Source:** [LeetCode 3522](https://leetcode.com/problems/calculate-score-after-performing-instructions/)

## Problem

`add` adds the value and moves on; `jump` moves by the value. Stop on leaving the array or revisiting. Return the score.

## Example

```text
input:  ["jump", "add", "add", "jump", "add", "jump"], [2, 1, 3, 1, -2, -3]
output: 1
```

## Approach

Simulate while marking visited positions.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
