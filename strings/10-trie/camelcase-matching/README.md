# Camelcase Matching

**Difficulty:** Medium · **Source:** [LeetCode 1023](https://leetcode.com/problems/camelcase-matching/)

## Problem

A query matches if the pattern can be turned into it by inserting only lower-case letters.

## Example

```text
input:  ["FooBar", "FooBarTest", "FootBall", "FrameBuffer", "ForceFeedBack"], "FB"
output: [true, false, true, true, false]
```

## Approach

The pattern must be a subsequence of the query, and every unmatched query character must be lower case.

## Complexity

- Time: O(total characters)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
