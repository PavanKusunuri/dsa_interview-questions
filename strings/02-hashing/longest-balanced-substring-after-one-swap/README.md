# Longest Balanced Substring with One Swap

**Difficulty:** Medium · **Source:** [LeetCode 3900](https://leetcode.com/problems/longest-balanced-substring-after-one-swap/)

## Problem

Swap at most one pair, then find the longest substring with equally many 0s and 1s.

## Example

```text
input:  "100001"
output: 4
```

## Approach

Prefix balance: a difference of 0 is balanced as is; a difference of **±2** can be fixed if a spare opposite bit exists outside. Keep the positions of each balance and binary search the earliest usable one.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
