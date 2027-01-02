# Minimum Sum of Values by Dividing Array

**Difficulty:** Hard · **Source:** [LeetCode 3117](https://leetcode.com/problems/minimum-sum-of-values-by-dividing-array/)

## Problem

Split into pieces with required ANDs, minimising the sum of their last elements.

## Example

```text
input:  [1, 4, 3, 3, 2], [0, 3, 3, 2]
output: 12
```

## Approach

DP over states **(pieces done, running AND)**; only a few distinct ANDs exist per position.

## Complexity

- Time: O(n * m * log max)
- Space: O(m * log max)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
