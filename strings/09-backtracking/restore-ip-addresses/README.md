# Restore IP Addresses

**Difficulty:** Medium · **Source:** [LeetCode 93](https://leetcode.com/problems/restore-ip-addresses/)

## Problem

Insert dots into a digit string to form all valid IPv4 addresses.

## Example

```text
input:  "25525511135"
output: ["255.255.11.135", "255.255.111.35"]
```

## Approach

Backtrack over 4 segments of length 1-3. A segment is valid if it is at most 255 and has no leading zero. At most `3^4` combinations exist.

## Complexity

- Time: O(1), since only strings of length 12 or less can succeed
- Space: O(1) excluding output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
