# Special Array II

**Difficulty:** Medium · **Source:** [LeetCode 3152](https://leetcode.com/problems/special-array-ii/)

## Problem

For each range, do neighbouring elements alternate parity?

## Example

```text
input:  [3, 4, 1, 2, 6], [[0, 4]]
output: [false]
```

## Approach

**Prefix count of bad pairs**; a range is special if the count does not change.

## Complexity

- Time: O(n + q)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
