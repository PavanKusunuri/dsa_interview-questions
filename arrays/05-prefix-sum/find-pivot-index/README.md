# Find Pivot Index

**Difficulty:** Easy · **Source:** [LeetCode 724](https://leetcode.com/problems/find-pivot-index/)

## Problem

Leftmost index whose left sum equals its right sum, or -1.

## Example

```text
input:  [1, 7, 3, 6, 5, 6]
output: 3
```

## Approach

With the total known, the right sum is `total - left - x`.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
