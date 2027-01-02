# Stone Game VII

**Difficulty:** Medium · **Source:** [LeetCode 1690](https://leetcode.com/problems/stone-game-vii/)

## Problem

Remove an end stone and score the sum of what is left. Find the final score difference.

## Example

```text
input:  [5, 3, 1, 4, 2]
output: 6
```

## Approach

Interval DP on the **difference for the player to move**.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
