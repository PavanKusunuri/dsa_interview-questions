# Sentence Similarity III

**Difficulty:** Medium · **Source:** [LeetCode 1813](https://leetcode.com/problems/sentence-similarity-iii/)

## Problem

Can one sentence become the other by inserting one contiguous block of words into one of them?

## Example

```text
input:  "My name is Haley", "My Haley"
output: true
```

## Approach

Match words from the front and from the back. The shorter sentence must be entirely covered by those two matches.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
