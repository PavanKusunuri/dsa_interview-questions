# Find the Maximum Number of Fruits Collected

**Difficulty:** Hard · **Source:** [LeetCode 3363](https://leetcode.com/problems/find-the-maximum-number-of-fruits-collected/)

## Problem

Most fruit three children can collect on their way to the bottom-right room.

## Example

```text
input:  [[1, 2, 3, 4], [5, 6, 8, 7], [9, 10, 11, 12], [13, 14, 15, 16]]
output: 100
```

## Approach

The first child must take the **diagonal**; the other two stay on their own side, each a simple DP.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
