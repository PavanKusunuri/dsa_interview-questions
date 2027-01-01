# Longest Alphabetical Continuous Substring

**Difficulty:** Medium · **Source:** [LeetCode 2414](https://leetcode.com/problems/length-of-the-longest-alphabetical-continuous-substring/)

## Problem

Find the longest run of consecutive alphabet letters (such as `abc`).

## Example

```text
input:  "abacaba"
output: 2
```

## Approach

Extend the run while each letter follows the previous one.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
