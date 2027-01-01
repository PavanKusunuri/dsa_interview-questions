# Shortest Substring Matching Two Stars

**Difficulty:** Hard · **Source:** [LeetCode 3455](https://leetcode.com/problems/shortest-matching-substring/)

## Problem

The pattern has exactly two `*`, each matching anything. Find the length of the shortest matching substring, or -1.

## Example

```text
input:  "abaacbaecebce", "ba*c*ce"
output: 8
```

## Approach

Find every occurrence of the three parts. For each position of the **middle** part take the latest first part ending before it and the earliest last part starting after it.

## Complexity

- Time: O(n * m) with built-in search (O(n + m) with KMP)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
