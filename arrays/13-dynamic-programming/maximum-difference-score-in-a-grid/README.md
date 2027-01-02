# Maximum Difference Score in a Grid

**Difficulty:** Medium · **Source:** [LeetCode 3148](https://leetcode.com/problems/maximum-difference-score-in-a-grid/)

## Problem

Best total of differences when moving only right or down.

## Example

```text
input:  [[9, 5, 7, 3], [8, 9, 6, 1], [6, 7, 14, 3], [2, 5, 3, 1]]
output: 9
```

## Approach

The score telescopes to end minus start: track the **minimum above or to the left**.

## Complexity

- Time: O(mn)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
