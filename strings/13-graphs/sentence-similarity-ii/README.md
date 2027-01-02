# Sentence Similarity II

**Difficulty:** Medium · **Source:** [LeetCode 737](https://leetcode.com/problems/sentence-similarity-ii/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Word similarity is transitive. Are two sentences similar word by word?

## Example

```text
input:  ["great", "acting", "skills"], ["fine", "drama", "talent"], [["great", "good"], ["fine", "good"], ["drama", "acting"], ["skills", "talent"]]
output: true
```

## Approach

Union-Find over words. Sentences match when they have equal length and each word pair has the same root.

## Complexity

- Time: O((p + n) * alpha)
- Space: O(p)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
