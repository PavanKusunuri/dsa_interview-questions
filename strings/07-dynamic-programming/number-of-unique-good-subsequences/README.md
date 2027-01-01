# Count Unique Good Subsequences

**Difficulty:** Hard · **Source:** [LeetCode 1987](https://leetcode.com/problems/number-of-unique-good-subsequences/)

## Problem

Count distinct binary subsequences with no leading zero (the string `0` counts), modulo 1e9+7.

## Example

```text
input:  "001"
output: 2
```

## Approach

Track the distinct subsequences starting with `1` that **end in 0** and **end in 1**. A new bit can be appended to all of them; a `1` can also start one.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
