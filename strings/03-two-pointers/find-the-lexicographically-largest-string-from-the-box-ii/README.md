# Largest Piece from All Splits, Long Words

**Difficulty:** Hard · **Source:** [LeetCode 3406](https://leetcode.com/problems/find-the-lexicographically-largest-string-from-the-box-ii/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Over all ways to split `word` into `num_friends` non-empty parts, find the largest part, for long words.

## Example

```text
input:  "dbca", 2
output: "dbc"
```

## Approach

Find the **largest suffix** in linear time with two competing starts, then cut it to the longest allowed length.

## Complexity

- Time: O(n)
- Space: O(1) besides the output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
