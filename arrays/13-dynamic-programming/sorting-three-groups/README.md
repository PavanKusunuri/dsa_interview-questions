# Sorting Three Groups

**Difficulty:** Medium · **Source:** [LeetCode 2826](https://leetcode.com/problems/sorting-three-groups/)

## Problem

Fewest removals to make an array of 1s, 2s and 3s non-decreasing.

## Example

```text
input:  [2, 1, 3, 2, 1]
output: 3
```

## Approach

Keep the **longest non-decreasing subsequence ending at each value**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
