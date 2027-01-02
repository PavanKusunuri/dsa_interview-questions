# Merge a Letter-Count String

**Difficulty:** Medium · **Source:** [LeetCode 3167](https://leetcode.com/problems/better-compression-of-string/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

A string such as `a3c9b2c1` lists letters with counts. Merge duplicates and order by letter.

## Example

```text
input:  "a3c9b2c1"
output: "a3b2c10"
```

## Approach

Parse each letter with its number, add them up, and write them sorted.

## Complexity

- Time: O(n)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
