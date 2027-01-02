# Minimum Operations to Reach Target Array

**Difficulty:** Medium · **Source:** [LeetCode 3810](https://leetcode.com/problems/minimum-operations-to-reach-target-array/)

## Problem

Fewest operations that rewrite all segments of one value at a time.

## Example

```text
input:  [1, 2, 3], [2, 1, 3]
output: 2
```

## Approach

Count the **distinct current values at mismatched positions**.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
