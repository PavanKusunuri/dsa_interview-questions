# Russian Doll Envelopes

**Difficulty:** Hard · **Source:** [LeetCode 354](https://leetcode.com/problems/russian-doll-envelopes/)

## Problem

Longest chain of envelopes each strictly fitting inside the next.

## Example

```text
input:  [[5, 4], [6, 4], [6, 7], [2, 3]]
output: 3
```

## Approach

Sort by width ascending and **height descending** for ties, then take the longest increasing subsequence of heights.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
