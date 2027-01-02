# Stone Game III

**Difficulty:** Hard · **Source:** [LeetCode 1406](https://leetcode.com/problems/stone-game-iii/)

## Problem

Players take 1 to 3 values from the front in turn. Who ends with the higher score?

## Example

```text
input:  [1, 2, 3, 7]
output: "Bob"
```

## Approach

DP from the end on the **score difference** for the player to move.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
