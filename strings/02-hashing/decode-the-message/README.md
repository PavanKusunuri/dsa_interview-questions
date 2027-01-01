# Decode the Message

**Difficulty:** Easy · **Source:** [LeetCode 2325](https://leetcode.com/problems/decode-the-message/)

## Problem

The order in which letters first appear in `key` defines a substitution for `a`, `b`, `c`, … Decode the message.

## Example

```text
input:  "the quick brown fox jumps over the lazy dog", "vkbs bs t suepuv"
output: "this is a secret"
```

## Approach

Build the table from the first occurrences, leaving spaces unchanged.

## Complexity

- Time: O(k + n)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
