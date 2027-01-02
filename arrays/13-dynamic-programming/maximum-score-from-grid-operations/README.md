# Maximum Score From Grid Operations

**Difficulty:** Hard · **Source:** [LeetCode 3225](https://leetcode.com/problems/maximum-score-from-grid-operations/)

## Problem

Best score after painting column prefixes black and scoring white neighbours.

## Example

```text
input:  [[0, 0, 0, 0, 0], [0, 0, 3, 0, 0], [0, 1, 0, 0, 0], [5, 0, 0, 3, 0], [0, 0, 0, 0, 2]]
output: 11
```

## Approach

DP over columns by **black height**, remembering whether the previous column's cells were already counted.

## Complexity

- Time: O(n^3)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
