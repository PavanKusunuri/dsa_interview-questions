# Process Special Operations I

**Difficulty:** Medium · **Source:** [LeetCode 3612](https://leetcode.com/problems/process-string-with-special-operations-i/)

## Problem

Letters are appended; `*` removes the last letter, `#` doubles the string, `%` reverses it.

## Example

```text
input:  "a#b%*"
output: "ba"
```

## Approach

Simulate directly; the input is at most 20 characters.

## Complexity

- Time: O(2^n) worst case
- Space: O(2^n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
