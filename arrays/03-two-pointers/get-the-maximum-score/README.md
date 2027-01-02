# Get the Maximum Score

**Difficulty:** Hard · **Source:** [LeetCode 1537](https://leetcode.com/problems/get-the-maximum-score/)

## Problem

Best score walking two sorted arrays, switching between them at shared values.

## Example

```text
input:  [2, 4, 5, 8, 10], [4, 6, 8, 9]
output: 30
```

## Approach

Walk both with two pointers, keeping a sum for each; at a **shared value both take the larger**.

## Complexity

- Time: O(n + m)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
