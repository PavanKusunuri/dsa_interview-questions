# Substrings Bounded by a Character

**Difficulty:** Medium · **Source:** [LeetCode 3084](https://leetcode.com/problems/count-substrings-starting-and-ending-with-given-character/)

## Problem

Count substrings that start and end with `c`.

## Example

```text
input:  "abada", "a"
output: 6
```

## Approach

With `m` occurrences there are `m (m + 1) / 2` choices of ends.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
