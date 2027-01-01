# Positions of Large Groups

**Difficulty:** Easy · **Source:** [LeetCode 830](https://leetcode.com/problems/positions-of-large-groups/)

## Problem

Return `[start, end]` for every run of at least three equal characters.

## Example

```text
input:  "abbxxxxzzy"
output: [[3, 6]]
```

## Approach

Scan once, closing a run whenever the character changes or the string ends.

## Complexity

- Time: O(n)
- Space: O(1) excluding output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
