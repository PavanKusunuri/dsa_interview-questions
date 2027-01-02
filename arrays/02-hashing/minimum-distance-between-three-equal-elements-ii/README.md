# Minimum Distance Between Three Equal Elements II

**Difficulty:** Medium · **Source:** [LeetCode 3741](https://leetcode.com/problems/minimum-distance-between-three-equal-elements-ii/)

## Problem

Smallest total pairwise distance among three equal elements (large input).

## Example

```text
input:  [1, 2, 1, 1, 3]
output: 6
```

## Approach

The distance is twice the span: compare each position with the **one two occurrences back**.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
