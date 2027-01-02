# H-Index

**Difficulty:** Medium · **Source:** [LeetCode 274](https://leetcode.com/problems/h-index/)

## Problem

Find the largest `h` such that `h` papers have at least `h` citations each.

## Example

```text
input:  [3, 0, 6, 1, 5]
output: 3
```

## Approach

Sort descending; `h` grows while the paper at position `i` has **more than `i`** citations.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
