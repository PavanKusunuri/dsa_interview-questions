# Count Connected Components in LCM Graph

**Difficulty:** Hard · **Source:** [LeetCode 3378](https://leetcode.com/problems/count-connected-components-in-lcm-graph/)

## Problem

Number of components when nodes join if their LCM is within a threshold.

## Example

```text
input:  [2, 4, 8, 3, 9], 5
output: 4
```

## Approach

For each divisor, link its multiples to the **smallest multiple present** (union-find).

## Complexity

- Time: O(n + t log t)
- Space: O(n + t)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
