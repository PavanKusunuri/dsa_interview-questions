# Are Two Sentences Similar

**Difficulty:** Easy · **Source:** [LeetCode 734](https://leetcode.com/problems/sentence-similarity/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Word by word, each pair must be equal or listed as similar. Similarity goes both ways but does not chain.

## Example

```text
input:  ["great", "acting", "skills"], ["fine", "drama", "talent"], [["great", "fine"], ["drama", "acting"], ["skills", "talent"]]
output: true
```

## Approach

Put every pair, in both orders, into a set.

## Complexity

- Time: O(n + p)
- Space: O(p)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
