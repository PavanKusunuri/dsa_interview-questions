# Longest Repeating Substring After Updates

**Difficulty:** Hard · **Source:** [LeetCode 2213](https://leetcode.com/problems/longest-substring-of-one-repeating-character/)

## Problem

After each single-character update, report the longest run of one character.

## Example

```text
input:  "babacc", "bcb", [1, 3, 3]
output: [3, 3, 4]
```

## Approach

**Segment tree** where each node keeps its longest prefix run, suffix run and best run. Children merge when the two characters at the boundary match.

## Complexity

- Time: O((n + q) log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
