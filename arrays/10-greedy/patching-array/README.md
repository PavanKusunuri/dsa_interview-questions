# Patching Array

**Difficulty:** Hard · **Source:** [LeetCode 330](https://leetcode.com/problems/patching-array/)

## Problem

Fewest numbers to add so that every value in `[1, n]` is a subset sum.

## Example

```text
input:  [1, 3], 6
output: 1
```

## Approach

If everything below `reach` is formable, use the next number when it is at most `reach`, else **patch `reach` itself** and double the range.

## Complexity

- Time: O(len + log n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
