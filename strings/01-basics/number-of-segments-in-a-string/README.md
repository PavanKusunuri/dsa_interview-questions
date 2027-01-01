# Number of Segments in a String

**Difficulty:** Easy · **Source:** [LeetCode 434](https://leetcode.com/problems/number-of-segments-in-a-string/)

## Problem

Count the segments in `s`, where a segment is a run of non-space characters.

## Example

```text
input:  "Hello, my name is John"
output: 5
```

## Approach

A segment starts at every non-space character that is either first or preceded by a space.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
