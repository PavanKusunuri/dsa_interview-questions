# Tallest Billboard

**Difficulty:** Hard · **Source:** [LeetCode 956](https://leetcode.com/problems/tallest-billboard/)

## Problem

Tallest equal pair of supports that can be built from disjoint sets of rods.

## Example

```text
input:  [1, 2, 3, 6]
output: 6
```

## Approach

Map **height difference to the tallest shorter side**; each rod is skipped, added to the taller side or added to the shorter one.

## Complexity

- Time: O(n * sum)
- Space: O(sum)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
