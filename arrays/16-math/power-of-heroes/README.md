# Power of Heroes

**Difficulty:** Hard · **Source:** [LeetCode 2681](https://leetcode.com/problems/power-of-heroes/)

## Problem

Sum over all groups of (maximum squared times minimum).

## Example

```text
input:  [2, 1, 4]
output: 141
```

## Approach

Sort; keep a running **sum of minimums** that doubles with every new element.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
