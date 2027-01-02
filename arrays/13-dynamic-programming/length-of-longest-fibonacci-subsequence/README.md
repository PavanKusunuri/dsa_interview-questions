# Length of Longest Fibonacci Subsequence

**Difficulty:** Medium · **Source:** [LeetCode 873](https://leetcode.com/problems/length-of-longest-fibonacci-subsequence/)

## Problem

Longest Fibonacci-like subsequence of a strictly increasing array.

## Example

```text
input:  [1, 2, 3, 4, 5, 6, 7, 8]
output: 5
```

## Approach

The state is the **last two elements**: a pair extends the pair whose first element is their difference.

## Complexity

- Time: O(n^2)
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
