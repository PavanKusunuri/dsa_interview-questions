# Eliminate Maximum Number of Monsters

**Difficulty:** Medium · **Source:** [LeetCode 1921](https://leetcode.com/problems/eliminate-maximum-number-of-monsters/)

## Problem

Most monsters shot, one per minute, before any reaches the city.

## Example

```text
input:  [1, 3, 4], [1, 1, 1]
output: 3
```

## Approach

Shoot in order of **arrival time**; the `i`-th shot must happen before that monster arrives.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
