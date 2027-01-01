# Longest Balanced Substring I

**Difficulty:** Medium · **Source:** [LeetCode 3713](https://leetcode.com/problems/longest-balanced-substring-i/)

## Problem

Find the longest substring in which every present letter occurs equally often.

## Example

```text
input:  "abbac"
output: 4
```

## Approach

Extend from every start, tracking the counts; balanced means `max * distinct == length`.

## Complexity

- Time: O(n^2)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
