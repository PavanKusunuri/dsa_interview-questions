# Find the Index of the Large Integer

**Difficulty:** Medium · **Source:** [LeetCode 1533](https://leetcode.com/problems/find-the-index-of-the-large-integer/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

All elements are equal except one larger one. Find it using `reader.compare_sub(l, r, x, y)`, which compares the sums of two subarrays.

## Example

```text
input:  [7, 7, 7, 7, 10, 7, 7, 7]
output: 4
```

## Approach

**Ternary narrowing**: compare two equal-length thirds; the heavier one, or the remainder, holds it.

## Complexity

- Time: O(log n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
