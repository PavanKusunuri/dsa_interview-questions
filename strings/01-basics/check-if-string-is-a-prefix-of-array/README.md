# Is the String a Prefix of the Array?

**Difficulty:** Easy · **Source:** [LeetCode 1961](https://leetcode.com/problems/check-if-string-is-a-prefix-of-array/)

## Problem

Is `s` the concatenation of the first `k` words for some `k`?

## Example

```text
input:  "iloveleetcode", ["i", "love", "leetcode", "apples"]
output: true
```

## Approach

Append words until the length reaches that of `s`, then compare.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
