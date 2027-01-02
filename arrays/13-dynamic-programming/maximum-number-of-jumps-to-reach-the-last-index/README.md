# Maximum Number of Jumps to Reach the Last Index

**Difficulty:** Medium · **Source:** [LeetCode 2770](https://leetcode.com/problems/maximum-number-of-jumps-to-reach-the-last-index/)

## Problem

Most forward jumps to reach the end when each jump changes value by at most `target`.

## Example

```text
input:  [1, 3, 6, 4, 1, 2], 2
output: 3
```

## Approach

**Longest-path DP** over indices.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
