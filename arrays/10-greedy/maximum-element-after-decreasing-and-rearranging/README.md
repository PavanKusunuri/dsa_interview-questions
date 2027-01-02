# Maximum Element After Decreasing and Rearranging

**Difficulty:** Medium · **Source:** [LeetCode 1846](https://leetcode.com/problems/maximum-element-after-decreasing-and-rearranging/)

## Problem

Largest value possible after lowering and reordering so neighbours differ by at most 1.

## Example

```text
input:  [2, 2, 1, 2, 1]
output: 2
```

## Approach

Sort and let each element be **at most one more than the previous**.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
