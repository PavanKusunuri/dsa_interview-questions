# Report a Spam Message

**Difficulty:** Medium · **Source:** [LeetCode 3295](https://leetcode.com/problems/report-spam-message/)

## Problem

A message is spam if at least two of its words are banned.

## Example

```text
input:  ["hello", "world", "leetcode"], ["world", "hello"]
output: true
```

## Approach

Put the banned words in a set and count hits.

## Complexity

- Time: O(total length)
- Space: O(banned)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
