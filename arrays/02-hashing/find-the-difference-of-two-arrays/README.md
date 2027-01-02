# Find the Difference of Two Arrays

**Difficulty:** Easy · **Source:** [LeetCode 2215](https://leetcode.com/problems/find-the-difference-of-two-arrays/)

## Problem

Distinct values found in only one of two arrays.

## Example

```text
input:  [1, 2, 3], [2, 4, 6]
output: [[1, 3], [4, 6]]
```

## Approach

**Set difference** in both directions, keeping first-appearance order.

## Complexity

- Time: O(n + m)
- Space: O(n + m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
