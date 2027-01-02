# Shortest Distinct Abbreviations for All Words

**Difficulty:** Hard · **Source:** [LeetCode 527](https://leetcode.com/problems/word-abbreviation/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Abbreviate each word as prefix + count + last letter, using the shortest prefix that keeps all results distinct. Keep the word if that is not shorter.

## Example

```text
input:  ["like", "god", "internal", "me", "internet", "interval", "intension", "face", "intrusion"]
output: ["l2e", "god", "internal", "me", "i6t", "interval", "inte4n", "f2e", "intr4n"]
```

## Approach

Start every prefix at length 1. Group equal abbreviations and **lengthen only the clashing ones** until none remain.

## Complexity

- Time: O(total length * longest word)
- Space: O(total length)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
