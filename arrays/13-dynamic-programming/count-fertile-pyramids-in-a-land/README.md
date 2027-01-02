# Count Fertile Pyramids in a Land

**Difficulty:** Hard · **Source:** [LeetCode 2088](https://leetcode.com/problems/count-fertile-pyramids-in-a-land/)

## Problem

Count upright and inverted pyramids of fertile cells.

## Example

```text
input:  [[0, 1, 1, 0], [1, 1, 1, 1]]
output: 2
```

## Approach

The height at an apex is **one more than the minimum of the three cells below**; each height `h` gives `h - 1` pyramids.

## Complexity

- Time: O(mn)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
