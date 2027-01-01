# Snake in a Matrix

**Difficulty:** Easy · **Source:** [LeetCode 3248](https://leetcode.com/problems/snake-in-matrix/)

## Problem

Start at cell 0 of an `n` by `n` grid and follow direction commands. Return the final cell number.

## Example

```text
input:  2, ["RIGHT", "DOWN"]
output: 3
```

## Approach

Moving a row changes the number by `n`, a column by 1.

## Complexity

- Time: O(commands)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
