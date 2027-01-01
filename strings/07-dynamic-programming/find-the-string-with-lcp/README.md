# Build a String from its LCP Matrix

**Difficulty:** Hard · **Source:** [LeetCode 2573](https://leetcode.com/problems/find-the-string-with-lcp/)

## Problem

`lcp[i][j]` is the longest common prefix of the suffixes at `i` and `j`. Return the smallest such string, or `""`.

## Example

```text
input:  [[4, 0, 2, 0], [0, 3, 0, 1], [2, 0, 2, 0], [0, 1, 0, 1]]
output: "abab"
```

## Approach

Assign letters greedily: every `j` with `lcp[i][j] > 0` gets the same letter as `i`. Then **recompute** the matrix from the string and compare.

## Complexity

- Time: O(n^2)
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
