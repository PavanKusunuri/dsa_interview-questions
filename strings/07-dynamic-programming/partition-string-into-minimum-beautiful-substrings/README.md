# Split into Powers of Five

**Difficulty:** Medium · **Source:** [LeetCode 2767](https://leetcode.com/problems/partition-string-into-minimum-beautiful-substrings/)

## Problem

Split a binary string into the fewest pieces, each a power of 5 in binary without leading zeros. Return -1 if impossible.

## Example

```text
input:  "1011"
output: 2
```

## Approach

List the powers of 5 that are short enough, then `dp` over prefixes.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
