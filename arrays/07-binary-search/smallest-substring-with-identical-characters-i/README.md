# Smallest Substring With Identical Characters I

**Difficulty:** Hard · **Source:** [LeetCode 3398](https://leetcode.com/problems/smallest-substring-with-identical-characters-i/)

## Problem

Shortest possible longest run of equal bits after a few flips.

## Example

```text
input:  "000001", 1
output: 2
```

## Approach

**Binary search the length**: a run of size `r` needs `r // (L + 1)` flips; length 1 means matching an alternating pattern.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
