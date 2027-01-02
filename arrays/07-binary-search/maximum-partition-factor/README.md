# Maximum Partition Factor

**Difficulty:** Hard · **Source:** [LeetCode 3710](https://leetcode.com/problems/maximum-partition-factor/)

## Problem

Largest minimum same-group distance when points are split into two groups.

## Example

```text
input:  [[0, 0], [0, 2], [2, 0], [2, 2]]
output: 4
```

## Approach

**Binary search the factor**: closer pairs must be in different groups, so test bipartiteness.

## Complexity

- Time: O(n^2 log n)
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
