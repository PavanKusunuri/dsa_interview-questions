# Maximal Square

**Difficulty:** Medium · **Source:** [LeetCode 221](https://leetcode.com/problems/maximal-square/)

## Problem

Area of the largest all-ones square.

## Example

```text
input:  [["1", "0", "1", "0", "0"], ["1", "0", "1", "1", "1"], ["1", "1", "1", "1", "1"], ["1", "0", "0", "1", "0"]]
output: 4
```

## Approach

The largest square ending at a cell is **one plus the smallest** of those above, left and diagonal.

## Complexity

- Time: O(m n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
