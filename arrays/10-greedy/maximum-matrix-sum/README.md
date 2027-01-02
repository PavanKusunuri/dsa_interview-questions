# Maximum Matrix Sum

**Difficulty:** Medium · **Source:** [LeetCode 1975](https://leetcode.com/problems/maximum-matrix-sum/)

## Problem

Largest matrix sum when you may negate adjacent pairs.

## Example

```text
input:  [[1, -1], [-1, 1]]
output: 4
```

## Approach

Signs can be moved anywhere, so only the **parity of negatives** matters; if odd, one smallest absolute value stays negative.

## Complexity

- Time: O(n^2)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
