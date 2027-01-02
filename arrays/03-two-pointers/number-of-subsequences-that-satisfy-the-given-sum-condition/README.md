# Number of Subsequences That Satisfy the Given Sum Condition

**Difficulty:** Medium · **Source:** [LeetCode 1498](https://leetcode.com/problems/number-of-subsequences-that-satisfy-the-given-sum-condition/)

## Problem

Count subsequences whose minimum plus maximum is at most `target`.

## Example

```text
input:  [3, 5, 6, 7], 9
output: 4
```

## Approach

Sort; for each smallest element find the **farthest allowed maximum**, then any subset between is valid.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
