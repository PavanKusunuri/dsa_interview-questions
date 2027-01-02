# Minimum Operations to Make Array Elements Zero

**Difficulty:** Hard · **Source:** [LeetCode 3495](https://leetcode.com/problems/minimum-operations-to-make-array-elements-zero/)

## Problem

Operations needed to zero a range when each one quarters two numbers.

## Example

```text
input:  [[1, 2], [2, 4]]
output: 3
```

## Approach

Each number needs as many steps as it has **base-4 digits**; two are handled per operation.

## Complexity

- Time: O(q log r)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
