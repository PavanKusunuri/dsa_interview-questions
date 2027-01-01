# Longest Zeros-then-Ones Block

**Difficulty:** Easy · **Source:** [LeetCode 2609](https://leetcode.com/problems/find-the-longest-balanced-substring-of-a-binary-string/)

## Problem

Find the longest substring of `k` zeros followed by `k` ones.

## Example

```text
input:  "01000111"
output: 6
```

## Approach

Match each maximal run of zeros with the run of ones after it.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
