# Remove All Occurrences of a Substring

**Difficulty:** Medium · **Source:** [LeetCode 1910](https://leetcode.com/problems/remove-all-occurrences-of-a-substring/)

## Problem

Repeatedly remove the leftmost occurrence of `part` until none remain.

## Example

```text
input:  "daabcbaabcbc", "abc"
output: "dab"
```

## Approach

Push characters onto a stack; whenever its tail equals `part`, pop those characters. This handles occurrences created by earlier removals. KMP would make it O(n + m).

## Complexity

- Time: O(n * m)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
