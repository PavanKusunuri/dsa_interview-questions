# Largest Divisible Subset

**Difficulty:** Medium · **Source:** [LeetCode 368](https://leetcode.com/problems/largest-divisible-subset/)

## Problem

Largest subset in which every pair is divisible one way or the other.

## Example

```text
input:  [1, 2, 3]
output: [1, 2]
```

## Approach

Sort; then it is a **longest chain** where each element divides the next. Store predecessors and rebuild.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
