# Number of Longest Increasing Subsequence

**Difficulty:** Medium · **Source:** [LeetCode 673](https://leetcode.com/problems/number-of-longest-increasing-subsequence/)

## Problem

Count the longest strictly increasing subsequences.

## Example

```text
input:  [1, 3, 5, 4, 7]
output: 2
```

## Approach

For each index keep the best **length** ending there and the **number** of ways to get it.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
