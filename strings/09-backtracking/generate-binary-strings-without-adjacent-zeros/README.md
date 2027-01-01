# Binary Strings without Adjacent Zeros

**Difficulty:** Medium · **Source:** [LeetCode 3211](https://leetcode.com/problems/generate-binary-strings-without-adjacent-zeros/)

## Problem

List all binary strings of length `n` with no two adjacent zeros.

## Example

```text
input:  3
output: ["010", "011", "101", "110", "111"]
```

## Approach

Extend level by level, appending `0` only after a `1`.

## Complexity

- Time: O(n * answers)
- Space: O(n * answers)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
