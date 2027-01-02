# Partition Array into Disjoint Intervals

**Difficulty:** Medium · **Source:** [LeetCode 915](https://leetcode.com/problems/partition-array-into-disjoint-intervals/)

## Problem

Shortest left part whose values are all at most every value on the right.

## Example

```text
input:  [5, 0, 3, 8, 6]
output: 3
```

## Approach

Track the left part's maximum; whenever a smaller value appears, **extend the left part** to it.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
