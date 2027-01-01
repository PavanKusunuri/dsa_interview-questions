# Smallest String after Deleting Duplicates

**Difficulty:** Hard · **Source:** [LeetCode 3816](https://leetcode.com/problems/lexicographically-smallest-string-after-deleting-duplicate-characters/)

## Problem

Repeatedly delete one copy of any letter that occurs at least twice. Find the smallest result.

## Example

```text
input:  "aaccb"
output: "aacb"
```

## Approach

A **monotonic stack**: pop a larger letter while another copy of it exists. At the end, trim duplicated letters from the tail, since a prefix is smaller.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
