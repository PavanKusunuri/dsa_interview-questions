# Longest Substring with At Most K Distinct Characters

**Difficulty:** Medium · **Source:** [LeetCode 340](https://leetcode.com/problems/longest-substring-with-at-most-k-distinct-characters/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Return the length of the longest substring containing at most `k` distinct characters.

## Example

```text
input:  "eceba", 2
output: 3
```

## Approach

Keep counts of the characters in the window. While there are more than `k` keys, drop characters from the left, deleting keys that reach zero.

## Complexity

- Time: O(n)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
