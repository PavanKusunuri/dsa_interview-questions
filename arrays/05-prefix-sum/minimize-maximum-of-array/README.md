# Minimize Maximum of Array

**Difficulty:** Medium · **Source:** [LeetCode 2439](https://leetcode.com/problems/minimize-maximum-of-array/)

## Problem

Smallest possible maximum when value can only move left.

## Example

```text
input:  [3, 7, 1, 6]
output: 5
```

## Approach

The first `i` elements cannot do better than their **rounded-up average**; take the largest such.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
