# Count Number of Special Subsequences

**Difficulty:** Hard · **Source:** [LeetCode 1955](https://leetcode.com/problems/count-number-of-special-subsequences/)

## Problem

Count subsequences made of zeros, then ones, then twos.

## Example

```text
input:  [0, 1, 2, 2]
output: 3
```

## Approach

Count subsequences ending in each stage; a new element can **extend, start, or be skipped**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
