# Merge Two 2D Arrays by Summing Values

**Difficulty:** Easy · **Source:** [LeetCode 2570](https://leetcode.com/problems/merge-two-2d-arrays-by-summing-values/)

## Problem

Merge two (id, value) lists, adding values of equal ids.

## Example

```text
input:  [[1, 2], [2, 3], [4, 5]], [[1, 4], [3, 2], [4, 1]]
output: [[1, 6], [2, 3], [3, 2], [4, 6]]
```

## Approach

**Accumulate by id** and output in id order.

## Complexity

- Time: O((n + m) log(n + m))
- Space: O(n + m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
