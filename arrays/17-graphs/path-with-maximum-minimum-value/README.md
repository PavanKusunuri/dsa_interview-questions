# Path With Maximum Minimum Value

**Difficulty:** Medium · **Source:** [LeetCode 1102](https://leetcode.com/problems/path-with-maximum-minimum-value/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Return the best score of a path from top-left to bottom-right, where a path's score is its smallest value.

## Example

```text
input:  [[5, 4, 5], [1, 2, 6], [7, 4, 6]]
output: 4
```

## Approach

**Dijkstra with a max-heap**: always extend the best bottleneck.

## Complexity

- Time: O(mn log(mn))
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
