# Find Indices With Index and Value Difference II

**Difficulty:** Medium · **Source:** [LeetCode 2905](https://leetcode.com/problems/find-indices-with-index-and-value-difference-ii/)

## Problem

Find two indices far enough apart whose values differ enough (large input).

## Example

```text
input:  [5, 1, 4, 1], 2, 4
output: [0, 3]
```

## Approach

Sweep `j`, keeping the **smallest and largest value** at least `indexDifference` behind it.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
