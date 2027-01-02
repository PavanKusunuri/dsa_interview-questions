# Maximum Path Score in a Grid

**Difficulty:** Medium · **Source:** [LeetCode 3742](https://leetcode.com/problems/maximum-path-score-in-a-grid/)

## Problem

Best grid path score without exceeding a total cost.

## Example

```text
input:  [[0, 1], [2, 0]], 1
output: 2
```

## Approach

Grid DP holding the **best score for every cost**.

## Complexity

- Time: O(mn min(k, m + n))
- Space: O(n min(k, m + n))

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
