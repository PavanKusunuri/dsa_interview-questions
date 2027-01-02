# Check if it is Possible to Split Array

**Difficulty:** Medium · **Source:** [LeetCode 2811](https://leetcode.com/problems/check-if-it-is-possible-to-split-array/)

## Problem

Can the array be split down to single elements with every larger piece summing to at least `m`?

## Example

```text
input:  [2, 2, 1], 4
output: true
```

## Approach

Peel one element at a time from **one adjacent pair** that reaches `m`.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
