# Expressive Words

**Difficulty:** Medium · **Source:** [LeetCode 809](https://leetcode.com/problems/expressive-words/)

## Problem

A word is "stretchy" for `s` if stretching some of its letter groups to size 3 or more produces `s`. Count the stretchy words.

## Example

```text
input:  "heeellooo", ["hello", "hi", "helo"]
output: 1
```

## Approach

Compare run-length encodings. Runs must have the same letters, and each pair of run lengths must be equal, or the target run is at least 3 and longer than the word's.

## Complexity

- Time: O(total characters)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
