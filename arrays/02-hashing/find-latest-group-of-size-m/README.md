# Find Latest Group of Size M

**Difficulty:** Medium · **Source:** [LeetCode 1562](https://leetcode.com/problems/find-latest-group-of-size-m/)

## Problem

Latest step at which a block of exactly `m` ones exists.

## Example

```text
input:  [3, 5, 1, 2, 4], 1
output: 4
```

## Approach

Store block lengths at their **two ends** and track how many blocks have length `m`.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
