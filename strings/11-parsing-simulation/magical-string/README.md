# Magical String

**Difficulty:** Medium · **Source:** [LeetCode 481](https://leetcode.com/problems/magical-string/)

## Problem

The string `1221121221221...` describes its own run lengths. Count the `1`s among the first `n` characters.

## Example

```text
input:  6
output: 3
```

## Approach

Generate it: a read pointer says how long the next run is, and runs alternate between 1 and 2.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
