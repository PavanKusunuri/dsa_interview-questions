# Minimum Window Substring

**Difficulty:** Hard · **Source:** [LeetCode 76](https://leetcode.com/problems/minimum-window-substring/)

## Problem

Find the shortest substring of `s` that contains every character of `t`, with multiplicity. Return `""` if none exists.

## Example

```text
input:  "ADOBECODEBANC", "ABC"
output: "BANC"
```

## Approach

1. Expand `right` until the window covers `t` (`missing == 0`).
2. Shrink `left` while it still covers, recording the best window.
3. Drop one needed character and repeat.

Each index enters and leaves the window once.

## Complexity

- Time: O(n + m)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
