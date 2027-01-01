# Sentence Similarity II

**Difficulty:** Medium · **Source:** [LeetCode 737](https://leetcode.com/problems/sentence-similarity-ii/)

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
