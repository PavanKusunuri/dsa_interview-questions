# Longest Happy String

**Difficulty:** Medium · **Source:** [LeetCode 1405](https://leetcode.com/problems/longest-happy-string/)

## Problem

Build the longest string of `a`, `b`, `c` (with at most the given counts) containing no `aaa`, `bbb` or `ccc`.

## Example

```text
input:  1, 1, 7
output: "ccaccbcc"
```

## Approach

Greedy: always use the letter with the **most remaining**, unless it would make a triple; then use the next most. Stop when nothing is usable.

## Complexity

- Time: O(a + b + c)
- Space: O(1) excluding output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
