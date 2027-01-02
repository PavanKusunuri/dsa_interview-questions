# Minimum Deletions to Make Array Beautiful

**Difficulty:** Medium · **Source:** [LeetCode 2216](https://leetcode.com/problems/minimum-deletions-to-make-array-beautiful/)

## Problem

Fewest deletions so the array splits into pairs of different values.

## Example

```text
input:  [1, 1, 2, 3, 5]
output: 1
```

## Approach

**Greedily build pairs**; drop a value that equals the open first element.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
