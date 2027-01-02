# Common Prefix with One Deletion

**Difficulty:** Medium · **Source:** [LeetCode 3460](https://leetcode.com/problems/longest-common-prefix-after-at-most-one-removal/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Delete at most one character from `s` to make its common prefix with `t` as long as possible.

## Example

```text
input:  "madxa", "madam"
output: 4
```

## Approach

Walk both; on the **first** mismatch skip one letter of `s`, on the second stop.

## Complexity

- Time: O(n + m)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
