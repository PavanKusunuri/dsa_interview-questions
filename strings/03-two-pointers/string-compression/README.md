# String Compression

**Difficulty:** Medium · **Source:** [LeetCode 443](https://leetcode.com/problems/string-compression/)

## Problem

Compress the character array **in place**: each run becomes the character followed by its length (omitted when 1). Return the new length.

## Example

```text
input:  ["a", "a", "b", "b", "c", "c", "c"]
result: length 6, contents ["a", "2", "b", "2", "c", "3"]
```

## Approach

A **read** pointer finds each run; a **write** pointer records the result. The compressed form is never longer than the run it replaces, so writing never overtakes reading.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
