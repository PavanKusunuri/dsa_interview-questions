# Rearrange Array Elements by Sign

**Difficulty:** Medium · **Source:** [LeetCode 2149](https://leetcode.com/problems/rearrange-array-elements-by-sign/)

## Problem

Alternate positive and negative values, keeping each group's order.

## Example

```text
input:  [3, 1, -2, -5, 2, -4]
output: [3, -2, 1, -5, 2, -4]
```

## Approach

Place positives at **even positions** and negatives at odd ones.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
