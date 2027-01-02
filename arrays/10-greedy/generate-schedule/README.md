# Generate Schedule

**Difficulty:** Medium · **Source:** [LeetCode 3680](https://leetcode.com/problems/generate-schedule/)

## Problem

A double round-robin schedule where no team plays two days running (any valid one is accepted on LeetCode).

## Example

```text
input:  2
output: []
```

## Approach

Impossible below five teams; otherwise **greedily** play the rested pair with the most matches left (checked for every n up to 50).

## Complexity

- Time: O(n^4)
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
