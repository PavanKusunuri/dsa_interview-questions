# Grid Illumination

**Difficulty:** Hard · **Source:** [LeetCode 1001](https://leetcode.com/problems/grid-illumination/)

## Problem

Answer whether queried cells are lit, switching off nearby lamps after each query.

## Example

```text
input:  5, [[0, 0], [4, 4]], [[1, 1], [1, 0]]
output: [1, 0]
```

## Approach

Count lit **rows, columns and both diagonals** in maps, and decrement them when a lamp is removed.

## Complexity

- Time: O(lamps + queries)
- Space: O(lamps)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
