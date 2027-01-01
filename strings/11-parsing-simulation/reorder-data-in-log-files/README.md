# Reorder Data in Log Files

**Difficulty:** Medium · **Source:** [LeetCode 937](https://leetcode.com/problems/reorder-data-in-log-files/)

## Problem

Letter-logs come first, sorted by content then identifier; digit-logs keep their original order after them.

## Example

```text
input:  ["dig1 8 1 5 1", "let1 art can", "dig2 3 6", "let2 own kit dig", "let3 art zero"]
output: ["let1 art can", "let3 art zero", "let2 own kit dig", "dig1 8 1 5 1", "dig2 3 6"]
```

## Approach

Partition into the two kinds, sort only the letter-logs by `(content, identifier)`, and append the digit-logs untouched.

## Complexity

- Time: O(n log n * L)
- Space: O(n * L)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
