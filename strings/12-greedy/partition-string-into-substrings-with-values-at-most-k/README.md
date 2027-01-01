# Fewest Parts with Value at Most K

**Difficulty:** Medium · **Source:** [LeetCode 2522](https://leetcode.com/problems/partition-string-into-substrings-with-values-at-most-k/)

## Problem

Split a digit string into parts whose numbers are each at most `k`. Return the fewest parts, or -1.

## Example

```text
input:  "165462", 60
output: 4
```

## Approach

Extend the current part greedily and start a new one when it would exceed `k`.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
