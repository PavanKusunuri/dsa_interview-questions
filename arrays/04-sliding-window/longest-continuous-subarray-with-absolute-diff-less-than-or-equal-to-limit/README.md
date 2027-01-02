# Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit

**Difficulty:** Medium · **Source:** [LeetCode 1438](https://leetcode.com/problems/longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit/)

## Problem

Longest subarray where the max and min differ by at most `limit`.

## Example

```text
input:  [8, 2, 4, 7], 4
output: 2
```

## Approach

Slide a window while keeping **two monotonic deques**, one for the max and one for the min.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
