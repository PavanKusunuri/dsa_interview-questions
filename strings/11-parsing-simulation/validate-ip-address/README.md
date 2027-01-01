# Validate IP Address

**Difficulty:** Medium · **Source:** [LeetCode 468](https://leetcode.com/problems/validate-ip-address/)

## Problem

Classify a string as `IPv4`, `IPv6` or `Neither`.

## Example

```text
input:  "172.16.254.1"
output: "IPv4"
```

## Approach

- **IPv4:** 4 parts split by `.`, each 0-255 with no leading zero.
- **IPv6:** 8 parts split by `:`, each 1-4 hex digits.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
