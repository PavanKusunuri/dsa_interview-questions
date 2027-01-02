# Shortest Abbreviation No Other Word Shares

**Difficulty:** Hard · **Source:** [LeetCode 411](https://leetcode.com/problems/minimum-unique-word-abbreviation/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Abbreviate `target` as short as possible (letters and counts) so that no dictionary word fits the same abbreviation.

## Example

```text
input:  "apple", ["blade"]
output: "a4"
```

## Approach

A choice of **kept positions** is a bitmask. It rules out a word of the same length if it keeps a position where that word differs. Try every mask that hits all difference masks and take the shortest.

## Complexity

- Time: O(2^m * (n + m))
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
