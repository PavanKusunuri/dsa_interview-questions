# Maximum Occurrences of a Substring

**Difficulty:** Medium · **Source:** [LeetCode 1297](https://leetcode.com/problems/maximum-number-of-occurrences-of-a-substring/)

## Problem

Count the most frequent substring that has at most `max_letters` distinct letters and a length between `min_size` and `max_size`.

## Example

```text
input:  "aababcaab", 2, 3, 4
output: 2
```

## Approach

A longer substring can never occur more often than its own prefix, so only length `min_size` matters.

## Complexity

- Time: O(n * min_size)
- Space: O(n * min_size)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
