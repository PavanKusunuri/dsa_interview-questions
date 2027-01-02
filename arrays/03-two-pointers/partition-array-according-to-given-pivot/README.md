# Partition Array According to Given Pivot

**Difficulty:** Medium · **Source:** [LeetCode 2161](https://leetcode.com/problems/partition-array-according-to-given-pivot/)

## Problem

Stable partition around a pivot value.

## Example

```text
input:  [9, 12, 5, 10, 14, 3, 10], 10
output: [9, 5, 3, 10, 10, 12, 14]
```

## Approach

Concatenate the **smaller, equal and larger** values in their original order.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
