# Longest Semi-Repetitive Substring

**Difficulty:** Medium · **Source:** [LeetCode 2730](https://leetcode.com/problems/find-the-longest-semi-repetitive-substring/)

## Problem

Find the longest substring of digits with at most one pair of equal neighbours.

## Example

```text
input:  "52233"
output: 4
```

## Approach

Remember where the last equal pair was. When a second pair appears, the window must start **at the second digit of the earlier pair**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
