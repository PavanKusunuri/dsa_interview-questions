# Substring with Maximum Cost

**Difficulty:** Medium · **Source:** [LeetCode 2606](https://leetcode.com/problems/find-the-substring-with-maximum-cost/)

## Problem

Letters listed in `chars` have given values; others are worth their alphabet position. Find the largest substring sum.

## Example

```text
input:  "adaa", "d", [-1000]
output: 2
```

## Approach

**Kadane's algorithm**: extend the current substring, or restart when its sum drops below zero.

## Complexity

- Time: O(n)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
