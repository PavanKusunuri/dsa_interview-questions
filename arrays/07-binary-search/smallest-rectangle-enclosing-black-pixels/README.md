# Smallest Rectangle Enclosing Black Pixels

**Difficulty:** Hard · **Source:** [LeetCode 302](https://leetcode.com/problems/smallest-rectangle-enclosing-black-pixels/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

A binary image has one connected region of `'1'` pixels, and `(x, y)` is one of them. Return the area of the smallest rectangle enclosing the region.

## Example

```text
input:  [["0", "0", "1", "0"], ["0", "1", "1", "0"], ["0", "1", "0", "0"]], 0, 2
output: 6
```

## Approach

Connectivity makes "this line has a black pixel" contiguous, so **binary search each of the four edges**.

## Complexity

- Time: O(m log n + n log m)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
