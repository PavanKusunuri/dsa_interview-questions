# Relative Sort Array

**Difficulty:** Easy · **Source:** [LeetCode 1122](https://leetcode.com/problems/relative-sort-array/)

## Problem

Sort `arr1` in the order given by `arr2`, with other values ascending at the end.

## Example

```text
input:  [2, 3, 1, 3, 2, 4, 6, 7, 9, 2, 19], [2, 1, 4, 3, 9, 6]
output: [2, 2, 2, 1, 4, 3, 3, 9, 6, 7, 19]
```

## Approach

Sort with a **two-part key**: rank in `arr2` first, then value.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
