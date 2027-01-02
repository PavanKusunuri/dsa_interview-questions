# Path with Maximum Probability

**Difficulty:** Medium · **Source:** [LeetCode 1514](https://leetcode.com/problems/path-with-maximum-probability/)

## Problem

Path with the highest product of edge success probabilities.

## Example

```text
input:  3, [[0, 1], [1, 2], [0, 2]], [0.5, 0.5, 0.2], 0, 2
output: 0.25
```

## Approach

**Dijkstra with a max-heap**, multiplying probabilities.

## Complexity

- Time: O((n + e) log n)
- Space: O(n + e)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
