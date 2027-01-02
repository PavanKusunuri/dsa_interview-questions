# Number of Paths with Max Score

**Difficulty:** Hard · **Source:** [LeetCode 1301](https://leetcode.com/problems/number-of-paths-with-max-score/)

## Problem

Best collectable sum and number of best paths from the bottom-right to the top-left of a board.

## Example

```text
input:  ["E23", "2X2", "12S"]
output: [7, 1]
```

## Approach

DP storing **(best sum, number of ways)** per cell, combining the three predecessors.

## Complexity

- Time: O(n^2)
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
