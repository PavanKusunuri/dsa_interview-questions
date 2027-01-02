# Substrings with All Letters Different

**Difficulty:** Medium · **Source:** [LeetCode 2743](https://leetcode.com/problems/count-substrings-without-repeating-character/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Count substrings that contain no repeated letter.

## Example

```text
input:  "abcd"
output: 10
```

## Approach

Each right end adds the length of the longest repeat-free window ending there.

## Complexity

- Time: O(n)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
