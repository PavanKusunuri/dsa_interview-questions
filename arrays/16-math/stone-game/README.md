# Stone Game

**Difficulty:** Medium · **Source:** [LeetCode 877](https://leetcode.com/problems/stone-game/)

## Problem

Players take piles from either end; does the first player win?

## Example

```text
input:  [5, 3, 4, 5]
output: true
```

## Approach

With an even number of piles the first player can **claim all odd or all even positions**, so they always win.

## Complexity

- Time: O(1)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
