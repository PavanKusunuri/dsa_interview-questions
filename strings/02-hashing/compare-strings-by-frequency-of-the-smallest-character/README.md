# Compare by Frequency of the Smallest Character

**Difficulty:** Medium · **Source:** [LeetCode 1170](https://leetcode.com/problems/compare-strings-by-frequency-of-the-smallest-character/)

## Problem

`f(s)` counts the smallest letter in `s`. For each query, count words with a larger `f`.

## Example

```text
input:  ["cbd"], ["zaaaz"]
output: [1]
```

## Approach

Precompute and sort the word scores, then binary search each query.

## Complexity

- Time: O((q + w) * L + w log w)
- Space: O(w)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
