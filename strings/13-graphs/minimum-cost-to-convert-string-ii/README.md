# Cheapest Substring Conversion II

**Difficulty:** Hard · **Source:** [LeetCode 2977](https://leetcode.com/problems/minimum-cost-to-convert-string-ii/)

## Problem

Rules convert whole substrings; the chosen segments must be disjoint (the same segment may be converted repeatedly).

## Example

```text
input:  "abcd", "acbe", ["a", "b", "c", "c", "e", "d"], ["b", "c", "b", "e", "b", "e"], [2, 5, 5, 1, 2, 20]
output: 28
```

## Approach

Give every rule string an id and run **Floyd-Warshall** between them. Then DP over positions: keep a matching letter for free, or convert a segment of some rule length.

## Complexity

- Time: O(m^3 + n * lengths * L)
- Space: O(m^2 + n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
