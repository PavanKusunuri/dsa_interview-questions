# Palindrome Removal

**Difficulty:** Hard · **Source:** [LeetCode 1246](https://leetcode.com/problems/palindrome-removal/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

One move removes a palindromic subarray. Return the fewest moves to empty the array.

## Example

```text
input:  [1, 2]
output: 2
```

## Approach

**Interval DP**: split the range, or wrap matching ends around the inside for free.

## Complexity

- Time: O(n^3)
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
