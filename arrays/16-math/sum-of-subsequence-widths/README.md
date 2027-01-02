# Sum of Subsequence Widths

**Difficulty:** Hard · **Source:** [LeetCode 891](https://leetcode.com/problems/sum-of-subsequence-widths/)

## Problem

Sum of `max - min` over all subsequences.

## Example

```text
input:  [2, 1, 3]
output: 6
```

## Approach

After sorting, element `i` is the maximum of **2^i** subsequences and the minimum of **2^(n-1-i)**.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
