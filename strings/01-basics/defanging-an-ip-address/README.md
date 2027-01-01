# Defanging an IP Address

**Difficulty:** Easy · **Source:** [LeetCode 1108](https://leetcode.com/problems/defanging-an-ip-address/)

## Problem

Replace every `.` in an IPv4 address with `[.]`.

## Example

```text
input:  "1.1.1.1"
output: "1[.]1[.]1[.]1"
```

## Approach

A single replace-all. In JavaScript use `split`/`join` or `replaceAll`, because `replace` with a string pattern only changes the first match.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
