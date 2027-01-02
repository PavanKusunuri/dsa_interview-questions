# Minimum Equal Sum of Two Arrays After Replacing Zeros

**Difficulty:** Medium · **Source:** [LeetCode 2918](https://leetcode.com/problems/minimum-equal-sum-of-two-arrays-after-replacing-zeros/)

## Problem

Smallest equal sum after replacing zeros with positive integers.

## Example

```text
input:  [3, 2, 0, 1, 0], [6, 5, 0]
output: 12
```

## Approach

Each side has a **minimum sum**; a side without zeros cannot grow.

## Complexity

- Time: O(n + m)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
