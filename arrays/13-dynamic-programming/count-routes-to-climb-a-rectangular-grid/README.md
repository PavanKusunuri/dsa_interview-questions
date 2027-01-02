# Count Routes to Climb a Rectangular Grid

**Difficulty:** Hard · **Source:** [LeetCode 3797](https://leetcode.com/problems/count-routes-to-climb-a-rectangular-grid/)

## Problem

Count climbing routes with short moves and no two sideways moves in a row.

## Example

```text
input:  ["..", "#."], 1
output: 2
```

## Approach

Row by row: add at most **one sideways move**, then go up; window sums come from prefix sums.

## Complexity

- Time: O(nm)
- Space: O(m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
