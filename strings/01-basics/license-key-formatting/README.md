# License Key Formatting

**Difficulty:** Easy · **Source:** [LeetCode 482](https://leetcode.com/problems/license-key-formatting/)

## Problem

Reformat a key of letters, digits and dashes into upper-case groups of `k` characters separated by dashes. Only the first group may be shorter.

## Example

```text
input:  "5F3Z-2e-9-w", 4
output: "5F3Z-2E9W"
```

## Approach

Strip the dashes and upper-case. The first group has `len % k` characters (or `k` when that is zero); the rest are exactly `k`.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
