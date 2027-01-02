# Grid Game

**Difficulty:** Medium · **Source:** [LeetCode 2017](https://leetcode.com/problems/grid-game/)

## Problem

Two robots cross a two-row grid; the first minimises what the second can collect.

## Example

```text
input:  [[2, 5, 4], [1, 5, 1]]
output: 4
```

## Approach

The second takes either the **top part right of the turn or the bottom part left of it**; pick the best turn column.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
