# Count Complete Substrings

**Difficulty:** Hard · **Source:** [LeetCode 2953](https://leetcode.com/problems/count-complete-substrings/)

## Problem

Count substrings where each present letter occurs exactly `k` times and neighbours differ by at most 2.

## Example

```text
input:  "igigee", 2
output: 3
```

## Approach

Cut the word wherever neighbours differ too much. In each piece, for `d` distinct letters slide a window of length `d * k` and track how many letters have exactly `k`.

## Complexity

- Time: O(26 * n)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
