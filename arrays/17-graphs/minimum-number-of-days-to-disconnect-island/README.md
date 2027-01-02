# Minimum Number of Days to Disconnect Island

**Difficulty:** Hard · **Source:** [LeetCode 1568](https://leetcode.com/problems/minimum-number-of-days-to-disconnect-island/)

## Problem

Fewest land cells to remove so that there is no longer exactly one island.

## Example

```text
input:  [[0, 1, 1, 0], [0, 1, 1, 0], [0, 0, 0, 0]]
output: 2
```

## Approach

The answer is **at most 2** (cut off a corner cell), so test 0, then removing each single cell.

## Complexity

- Time: O((mn)^2)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
