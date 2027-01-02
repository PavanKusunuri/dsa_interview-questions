# Read N Characters Given Read4

**Difficulty:** Easy · **Source:** [LeetCode 157](https://leetcode.com/problems/read-n-characters-given-read4/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Implement reading `n` characters from a file using only `read4`, which copies up to 4 characters per call. Return the characters read. (LeetCode's version writes them into a buffer and returns how many.)

## Example

```text
input:  "abc", 4
output: "abc"
```

## Approach

Keep calling `read4` until **enough characters arrive or it returns fewer than 4**, then trim the extra.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
