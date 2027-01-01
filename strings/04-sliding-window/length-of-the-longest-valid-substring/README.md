# Longest Substring Without Forbidden Words

**Difficulty:** Hard · **Source:** [LeetCode 2781](https://leetcode.com/problems/length-of-the-longest-valid-substring/)

## Problem

Find the longest substring containing none of the forbidden strings (each at most 10 long).

## Example

```text
input:  "cbaaaabc", ["aaa", "cb"]
output: 4
```

## Approach

For each right end, look for a forbidden suffix of at most 10 letters; if found, move the left boundary just past its start.

## Complexity

- Time: O(n * 10^2)
- Space: O(total forbidden length)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
