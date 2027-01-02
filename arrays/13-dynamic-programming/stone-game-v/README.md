# Stone Game V

**Difficulty:** Hard · **Source:** [LeetCode 1563](https://leetcode.com/problems/stone-game-v/)

## Problem

Repeatedly split the row and keep the smaller part, scoring its sum. Best total score.

## Example

```text
input:  [6, 2, 3, 4, 5, 5]
output: 18
```

## Approach

Interval DP, made quadratic by tracking the **balance point** and running maxima of `sum + score` from each end.

## Complexity

- Time: O(n^2)
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
