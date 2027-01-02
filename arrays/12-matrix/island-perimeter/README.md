# Island Perimeter

**Difficulty:** Easy · **Source:** [LeetCode 463](https://leetcode.com/problems/island-perimeter/)

## Problem

Perimeter of the single island in a grid.

## Example

```text
input:  [[0, 1, 0, 0], [1, 1, 1, 0], [0, 1, 0, 0], [1, 1, 0, 0]]
output: 16
```

## Approach

Each land cell adds 4; each **shared edge** between two land cells removes 2.

## Complexity

- Time: O(m n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
