# Special Binary String

**Difficulty:** Hard · **Source:** [LeetCode 761](https://leetcode.com/problems/special-binary-string/)

## Problem

A special string has equal 1s and 0s and no prefix with more 0s than 1s. Swap adjacent special substrings to make the string as large as possible.

## Example

```text
input:  "11011000"
output: "11100100"
```

## Approach

Think of `1` as `(` and `0` as `)`. Split into top-level groups, maximise each group's inside recursively, then sort the groups in **descending** order.

## Complexity

- Time: O(n^2 log n)
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
