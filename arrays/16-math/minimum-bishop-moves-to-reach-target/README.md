# Minimum Bishop Moves to Reach Target

**Difficulty:** Medium · **Source:** [LeetCode 4034](https://leetcode.com/problems/minimum-bishop-moves-to-reach-target/)

## Problem

Fewest bishop moves between two squares.

## Example

```text
input:  [8, 1], [1, 8]
output: 1
```

## Approach

Different colours are unreachable; a shared diagonal takes **one move, otherwise two**.

## Complexity

- Time: O(1)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
