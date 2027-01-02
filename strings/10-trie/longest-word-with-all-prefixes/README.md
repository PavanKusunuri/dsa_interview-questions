# Longest Word Built Letter by Letter

**Difficulty:** Medium · **Source:** [LeetCode 1858](https://leetcode.com/problems/longest-word-with-all-prefixes/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Find the longest word whose every prefix is also in the list, smallest on ties.

## Example

```text
input:  ["k", "ki", "kir", "kira", "kiran"]
output: "kiran"
```

## Approach

Process words **shortest first**: a word qualifies if it has length 1 or its prefix without the last letter qualified.

## Complexity

- Time: O(total length + n log n)
- Space: O(total length)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
