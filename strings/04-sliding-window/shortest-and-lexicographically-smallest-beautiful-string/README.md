# Shortest Substring with K Ones

**Difficulty:** Medium · **Source:** [LeetCode 2904](https://leetcode.com/problems/shortest-and-lexicographically-smallest-beautiful-string/)

## Problem

Among substrings with exactly `k` ones, return the shortest, then lexicographically smallest.

## Example

```text
input:  "100011001", 3
output: "11001"
```

## Approach

A shortest one starts and ends with a `1`, so slide over the **positions of the ones**.

## Complexity

- Time: O(n^2) for comparing substrings
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
