# Shortest Word Distance II

**Difficulty:** Medium · **Source:** [LeetCode 244](https://leetcode.com/problems/shortest-word-distance-ii/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

The same question, asked many times on a fixed list.

## Example

```text
operations: ["WordDistance", "shortest", "shortest"]
arguments:  [[["practice", "makes", "perfect", "coding", "makes"]], ["coding", "practice"], ["makes", "coding"]]
results:    [null, 3, 1]
```

## Approach

Precompute each word's positions. A query merges the two sorted position lists with two pointers, advancing the smaller.

## Complexity

- Time: O(n) to build, O(a + b) per query
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
