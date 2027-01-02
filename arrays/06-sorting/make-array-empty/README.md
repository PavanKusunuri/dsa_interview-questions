# Make Array Empty

**Difficulty:** Hard · **Source:** [LeetCode 2659](https://leetcode.com/problems/make-array-empty/)

## Problem

Operations to empty an array by removing the minimum or rotating.

## Example

```text
input:  [3, 4, -1]
output: 5
```

## Approach

Visit values in sorted order; each **wrap-around** costs one extra step per element still left.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
