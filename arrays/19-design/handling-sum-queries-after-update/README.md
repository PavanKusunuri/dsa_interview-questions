# Handling Sum Queries After Update

**Difficulty:** Hard · **Source:** [LeetCode 2569](https://leetcode.com/problems/handling-sum-queries-after-update/)

## Problem

Answer queries that flip a bit range and add the bits, times `p`, to a second array.

## Example

```text
input:  [1, 0, 1], [0, 0, 0], [[1, 1, 1], [2, 1, 0], [3, 0, 0]]
output: [3]
```

## Approach

Only the total of the second array is asked: keep it, plus a **lazy segment tree counting ones**.

## Complexity

- Time: O(n + q log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
