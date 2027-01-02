# Pancake Sorting

**Difficulty:** Medium · **Source:** [LeetCode 969](https://leetcode.com/problems/pancake-sorting/)

## Problem

Sort a permutation using only prefix reversals; return the sizes flipped.

## Example

```text
input:  [3, 2, 4, 1]
output: [3, 4, 2, 3, 1, 2]   (other answers may also be valid)
```

## Approach

For each size from `n` down: **flip the largest to the front, then flip it to the end**.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
