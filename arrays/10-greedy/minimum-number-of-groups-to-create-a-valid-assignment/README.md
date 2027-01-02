# Minimum Number of Groups to Create a Valid Assignment

**Difficulty:** Medium · **Source:** [LeetCode 2910](https://leetcode.com/problems/minimum-number-of-groups-to-create-a-valid-assignment/)

## Problem

Fewest boxes of equal-valued balls with sizes differing by at most one.

## Example

```text
input:  [3, 2, 3, 2, 3]
output: 2
```

## Approach

Try **box size `s` from large to small**; a count `c` works if its remainder fits into its quotient.

## Complexity

- Time: O(n * min count / s)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
