# Number Of Corner Rectangles

**Difficulty:** Medium · **Source:** [LeetCode 750](https://leetcode.com/problems/number-of-corner-rectangles/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Count rectangles whose four corners are all `1`.

## Example

```text
input:  [[1, 0, 0, 1, 0], [0, 0, 1, 0, 1], [0, 0, 0, 1, 0], [1, 0, 1, 0, 1]]
output: 1
```

## Approach

For each row, every **pair of ones** completes a rectangle with each earlier row that had the same pair.

## Complexity

- Time: O(m n^2)
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
