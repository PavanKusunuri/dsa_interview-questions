# Merge Equal Characters that are Close, Long Input

**Difficulty:** Medium · **Source:** [LeetCode 4019](https://leetcode.com/problems/merge-close-characters-ii/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

While two equal characters are at most `k` apart, delete the later one. Handle long strings.

## Example

```text
input:  "abca", 3
output: "abc"
```

## Approach

Build the result and remember **where each letter was last kept** in it.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
