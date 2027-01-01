# Fill Question Marks to Minimise Repeats

**Difficulty:** Medium · **Source:** [LeetCode 3081](https://leetcode.com/problems/replace-question-marks-in-string-to-minimize-its-value/)

## Problem

A string's value adds, for each character, how often it appeared earlier. Fill the `?`s to minimise it, then lexicographically.

## Example

```text
input:  "???"
output: "abc"
```

## Approach

Pick the currently **least used** letter for each `?`; then place the chosen letters in sorted order.

## Complexity

- Time: O(26 * n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
