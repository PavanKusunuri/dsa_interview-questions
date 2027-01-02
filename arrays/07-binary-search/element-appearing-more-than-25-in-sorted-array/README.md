# Element Appearing More Than 25% In Sorted Array

**Difficulty:** Easy · **Source:** [LeetCode 1287](https://leetcode.com/problems/element-appearing-more-than-25-in-sorted-array/)

## Problem

Find the value filling more than a quarter of a sorted array.

## Example

```text
input:  [1, 2, 2, 6, 6, 6, 6, 7, 10]
output: 6
```

## Approach

It must appear at index `i` and `i + n // 4` for some `i`.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
