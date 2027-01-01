# Substring Matching with One Star

**Difficulty:** Easy · **Source:** [LeetCode 3407](https://leetcode.com/problems/substring-matching-pattern/)

## Problem

Can the pattern, whose single `*` matches anything, appear as a substring of `s`?

## Example

```text
input:  "leetcode", "ee*e"
output: true
```

## Approach

Find the left part as early as possible, then look for the right part after it.

## Complexity

- Time: O(n * m)
- Space: O(m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
