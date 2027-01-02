# Sort an Array

**Difficulty:** Medium · **Source:** [LeetCode 912](https://leetcode.com/problems/sort-an-array/)

## Problem

Sort an array in `O(n log n)` without the built-in sort.

## Example

```text
input:  [5, 2, 3, 1]
output: [1, 2, 3, 5]
```

## Approach

**Heap sort:** build a max-heap in place, then repeatedly move the top to the end.

## Complexity

- Time: O(n log n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
