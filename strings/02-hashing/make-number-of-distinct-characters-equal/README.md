# Equalise Distinct Letter Counts

**Difficulty:** Medium · **Source:** [LeetCode 2531](https://leetcode.com/problems/make-number-of-distinct-characters-equal/)

## Problem

Swap exactly one character of `word1` with one of `word2`. Can both end with the same number of distinct letters?

## Example

```text
input:  "ac", "b"
output: false
```

## Approach

Only the **pair of letters** matters: try all 26 × 26 swaps on the count tables.

## Complexity

- Time: O(26^3 + n)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
