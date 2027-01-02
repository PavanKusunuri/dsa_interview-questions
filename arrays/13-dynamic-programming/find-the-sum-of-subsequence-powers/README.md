# Find the Sum of Subsequence Powers

**Difficulty:** Hard · **Source:** [LeetCode 3098](https://leetcode.com/problems/find-the-sum-of-subsequence-powers/)

## Problem

Sum of the smallest gap over all subsequences of length `k`.

## Example

```text
input:  [1, 2, 3, 4], 3
output: 4
```

## Approach

Sum over thresholds `d` the **number of subsequences whose gaps are all at least `d`**, counted by a prefix-sum DP.

## Complexity

- Time: O(n^3 k)
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
