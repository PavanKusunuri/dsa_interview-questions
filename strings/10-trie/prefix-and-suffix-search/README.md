# Prefix and Suffix Search

**Difficulty:** Hard · **Source:** [LeetCode 745](https://leetcode.com/problems/prefix-and-suffix-search/)

## Problem

Given words, answer queries `f(prefix, suffix)` with the **largest index** of a matching word, or -1.

## Example

```text
operations: ["WordFilter", "f", "f", "f"]
arguments:  [[["apple", "ape"]], ["a", "e"], ["ap", "le"], ["b", "e"]]
results:    [null, 1, 0, -1]
```

## Approach

Precompute every (prefix, suffix) pair of every word. Later words overwrite earlier ones, so each key holds the largest index. This trades space for O(1) queries.

## Complexity

- Time: O(n * L^3) to build, O(L) per query
- Space: O(n * L^3)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
