# Replace ? Without Repeating Neighbours

**Difficulty:** Easy · **Source:** [LeetCode 1576](https://leetcode.com/problems/replace-all-s-to-avoid-consecutive-repeating-characters/)

## Problem

Fill each `?` so that no two neighbouring characters are equal.

## Example

```text
input:  "?zs"
output: "azs"
```

## Approach

Three letters are always enough: pick one that matches neither neighbour.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
