# Set Mismatch

**Difficulty:** Easy · **Source:** [LeetCode 645](https://leetcode.com/problems/set-mismatch/)

## Problem

One value of `1..n` is duplicated and another missing. Find both.

## Example

```text
input:  [1, 2, 2, 4]
output: [2, 3]
```

## Approach

Compare the sum with the **sum of distinct values** and with the expected sum.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
