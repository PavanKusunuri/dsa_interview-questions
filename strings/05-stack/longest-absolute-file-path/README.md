# Longest Absolute File Path

**Difficulty:** Medium · **Source:** [LeetCode 388](https://leetcode.com/problems/longest-absolute-file-path/)

## Problem

A file system is given as text where tabs show depth. Find the length of the longest absolute path to a **file** (names containing a dot).

## Example

```text
input:  "dir\n\tsubdir1\n\tsubdir2\n\t\tfile.ext"
output: 20
```

## Approach

Keep the path length at each depth. A directory stores `parent + len(name) + 1` (for the slash); a file updates the answer.

## Complexity

- Time: O(n)
- Space: O(depth)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
