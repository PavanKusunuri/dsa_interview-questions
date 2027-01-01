# Make The String Great

**Difficulty:** Easy · **Source:** [LeetCode 1544](https://leetcode.com/problems/make-the-string-great/)

## Problem

Repeatedly remove adjacent pairs that are the same letter in different cases.

## Example

```text
input:  "leEeetcode"
output: "leetcode"
```

## Approach

Stack again: two letters cancel when they differ but match after swapping case.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
