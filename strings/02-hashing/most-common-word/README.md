# Most Common Word

**Difficulty:** Easy · **Source:** [LeetCode 819](https://leetcode.com/problems/most-common-word/)

## Problem

Find the most frequent word in a paragraph, ignoring case and punctuation, excluding banned words.

## Example

```text
input:  "Bob hit a ball, the hit BALL flew far after it was hit.", ["hit"]
output: "ball"
```

## Approach

Lower-case, extract letter runs (so `b,b` splits correctly), skip banned words, and count.

## Complexity

- Time: O(n + b)
- Space: O(n + b)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
