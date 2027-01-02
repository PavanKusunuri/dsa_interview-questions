# Find the Maximum Factor Score of Array

**Difficulty:** Medium · **Source:** [LeetCode 3334](https://leetcode.com/problems/find-the-maximum-factor-score-of-array/)

## Problem

Largest LCM times GCD after removing at most one element.

## Example

```text
input:  [2, 4, 8, 16]
output: 64
```

## Approach

**Try every removal** and recompute both.

## Complexity

- Time: O(n^2 log V)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
