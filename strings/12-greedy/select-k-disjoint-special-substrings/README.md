# Pick K Disjoint Self-Contained Substrings

**Difficulty:** Medium · **Source:** [LeetCode 3458](https://leetcode.com/problems/select-k-disjoint-special-substrings/)

## Problem

A special substring contains every occurrence of its letters and is not the whole string. Can you pick `k` disjoint ones?

## Example

```text
input:  "abcdbaefab", 2
output: true
```

## Approach

Each letter gives at most one minimal such interval. Then schedule the most intervals by **earliest end**.

## Complexity

- Time: O(26 * n)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
