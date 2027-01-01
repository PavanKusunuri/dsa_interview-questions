# Longest Balanced Substring II

**Difficulty:** Medium · **Source:** [LeetCode 3714](https://leetcode.com/problems/longest-balanced-substring-ii/)

## Problem

The same question for long strings of only `a`, `b` and `c`.

## Example

```text
input:  "abbac"
output: 4
```

## Approach

Handle one, two and three letters separately. One: the longest run. Two: prefix **difference** of that pair, reset at the third letter. Three: remember the first position of each `(a - b, a - c)`.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
