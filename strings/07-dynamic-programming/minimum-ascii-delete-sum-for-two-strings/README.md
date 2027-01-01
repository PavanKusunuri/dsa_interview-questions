# Minimum ASCII Delete Sum

**Difficulty:** Medium · **Source:** [LeetCode 712](https://leetcode.com/problems/minimum-ascii-delete-sum-for-two-strings/)

## Problem

Delete characters to make the strings equal, minimising the sum of the deleted ASCII codes.

## Example

```text
input:  "sea", "eat"
output: 231
```

## Approach

Find the common subsequence with the **largest** ASCII weight, then subtract twice that from the total weight.

## Complexity

- Time: O(n * m)
- Space: O(m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
