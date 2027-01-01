# Longest Substring Without Repeating Characters

**Difficulty:** Medium · **Source:** [LeetCode 3](https://leetcode.com/problems/longest-substring-without-repeating-characters/)

## Problem

Return the length of the longest substring with all-distinct characters.

## Example

```text
input:  "abcabcbb"
output: 3
```

## Approach

Keep a window `[start, i]` without duplicates and remember each character's last index. When `s[i]` was already seen **inside the window**, jump `start` just past that occurrence.

The `>= start` check matters: an old occurrence outside the window must not move `start` backwards.

## Complexity

- Time: O(n)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
