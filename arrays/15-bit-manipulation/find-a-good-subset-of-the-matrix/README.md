# Find a Good Subset of the Matrix

**Difficulty:** Hard · **Source:** [LeetCode 2732](https://leetcode.com/problems/find-a-good-subset-of-the-matrix/)

## Problem

Find rows whose every column sum is at most half the number of rows chosen.

## Example

```text
input:  [[0, 1, 1, 0], [0, 0, 0, 1], [1, 1, 1, 1]]
output: [0, 1]
```

## Approach

If any good set exists, there is one of **size 1 or 2**: a zero row, or two rows with no common one.

## Complexity

- Time: O(mn + 4^n)
- Space: O(2^n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
