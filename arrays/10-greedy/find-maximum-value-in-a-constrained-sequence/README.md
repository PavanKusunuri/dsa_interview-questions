# Find Maximum Value in a Constrained Sequence

**Difficulty:** Medium · **Source:** [LeetCode 3796](https://leetcode.com/problems/find-maximum-value-in-a-constrained-sequence/)

## Problem

Largest value in a sequence with limited steps and capped positions.

## Example

```text
input:  10, [[3, 1], [8, 1]], [2, 2, 3, 1, 4, 5, 1, 1, 2]
output: 6
```

## Approach

**Forward and backward passes** tighten every position to its best value.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
