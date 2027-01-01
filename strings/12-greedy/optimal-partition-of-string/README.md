# Optimal Partition of String

**Difficulty:** Medium · **Source:** [LeetCode 2405](https://leetcode.com/problems/optimal-partition-of-string/)

## Problem

Split into the fewest substrings with all-unique characters.

## Example

```text
input:  "abacaba"
output: 4
```

## Approach

Greedy: extend the current piece until a character repeats, then start a new one. Extending as far as possible never hurts.

## Complexity

- Time: O(n)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
