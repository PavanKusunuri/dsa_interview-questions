# Maximum Number of Moves in a Grid

**Difficulty:** Medium · **Source:** [LeetCode 2684](https://leetcode.com/problems/maximum-number-of-moves-in-a-grid/)

## Problem

Longest run of rightward moves through strictly larger values.

## Example

```text
input:  [[2, 4, 3, 5], [5, 4, 9, 3], [3, 4, 2, 11], [10, 9, 13, 15]]
output: 3
```

## Approach

Carry the **set of reachable rows** column by column.

## Complexity

- Time: O(mn)
- Space: O(m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
