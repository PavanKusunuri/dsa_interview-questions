# Maximum Multiplication Score

**Difficulty:** Medium · **Source:** [LeetCode 3290](https://leetcode.com/problems/maximum-multiplication-score/)

## Problem

Best weighted sum of four elements chosen in order.

## Example

```text
input:  [3, 2, 5, 6], [2, -6, 4, -5, -3, 2, -7]
output: 26
```

## Approach

DP over **how many weights are used** so far, updated from high to low.

## Complexity

- Time: O(4n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
