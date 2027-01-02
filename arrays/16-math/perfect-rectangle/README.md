# Perfect Rectangle

**Difficulty:** Hard · **Source:** [LeetCode 391](https://leetcode.com/problems/perfect-rectangle/)

## Problem

Do the rectangles tile one rectangle exactly, with no gaps or overlaps?

## Example

```text
input:  [[1, 1, 3, 3], [3, 1, 4, 2], [3, 2, 4, 4], [1, 3, 2, 4], [2, 3, 3, 4]]
output: true
```

## Approach

Areas must add up to the bounding box, and only its **four corners** may appear an odd number of times.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
