# Largest Sum of Averages

**Difficulty:** Medium · **Source:** [LeetCode 813](https://leetcode.com/problems/largest-sum-of-averages/)

## Problem

Split into at most `k` blocks to maximise the sum of block averages.

## Example

```text
input:  [9, 1, 2, 3, 9], 3
output: 20.0
```

## Approach

DP over **(prefix length, number of blocks)**, choosing where the last block starts.

## Complexity

- Time: O(k n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
