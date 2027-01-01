# String Compression II

**Difficulty:** Hard · **Source:** [LeetCode 1531](https://leetcode.com/problems/string-compression-ii/)

## Problem

Delete at most `k` characters to make the run-length encoding as short as possible.

## Example

```text
input:  "aaabcccd", 2
output: 4
```

## Approach

`best(i, k)`: either delete `s[i]`, or start a run of that letter here, extending to `j` and deleting the other letters in between.

## Complexity

- Time: O(n^2 * k)
- Space: O(n * k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
