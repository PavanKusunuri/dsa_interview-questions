# Remove Comments

**Difficulty:** Medium · **Source:** [LeetCode 722](https://leetcode.com/problems/remove-comments/)

## Problem

Strip `//` line comments and `/* */` block comments from source lines.

## Example

```text
input:  ["a/*comment", "line", "more_comment*/b"]
output: ["ab"]
```

## Approach

A two-state scanner (inside a block or not). A line is emitted only when not inside a block, so text before and after a multi-line block joins into one line.

## Complexity

- Time: O(total characters)
- Space: O(total characters)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
