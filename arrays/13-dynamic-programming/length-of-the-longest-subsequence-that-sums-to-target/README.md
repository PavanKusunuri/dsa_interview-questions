# Length of the Longest Subsequence That Sums to Target

**Difficulty:** Medium · **Source:** [LeetCode 2915](https://leetcode.com/problems/length-of-the-longest-subsequence-that-sums-to-target/)

## Problem

Length of the longest subsequence that sums to the target.

## Example

```text
input:  [1, 2, 3, 4, 5], 9
output: 3
```

## Approach

**0/1 knapsack** that maximises the number of items for each sum.

## Complexity

- Time: O(n * target)
- Space: O(target)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
