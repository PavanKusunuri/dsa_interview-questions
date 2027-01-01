# Strings Seen While Typing

**Difficulty:** Medium · **Source:** [LeetCode 3324](https://leetcode.com/problems/find-the-sequence-of-strings-appeared-on-the-screen/)

## Problem

One key appends `a`; the other advances the last letter. List every string shown while typing `target` optimally.

## Example

```text
input:  "abc"
output: ["a", "aa", "ab", "aba", "abb", "abc"]
```

## Approach

For each target letter, count up from `a` on the end of what is already typed.

## Complexity

- Time: O(26 * n^2)
- Space: O(26 * n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
