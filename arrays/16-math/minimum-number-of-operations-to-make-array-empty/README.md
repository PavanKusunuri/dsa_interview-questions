# Minimum Number of Operations to Make Array Empty

**Difficulty:** Medium · **Source:** [LeetCode 2870](https://leetcode.com/problems/minimum-number-of-operations-to-make-array-empty/)

## Problem

Fewest deletions of equal pairs or triples that empty the array.

## Example

```text
input:  [2, 3, 3, 2, 2, 4, 2, 3, 4]
output: 4
```

## Approach

A count of `c` needs **`ceil(c / 3)`** steps; a count of one is impossible.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
