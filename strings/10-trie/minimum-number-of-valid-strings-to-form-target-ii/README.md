# Fewest Word Prefixes to Build Target II

**Difficulty:** Hard · **Source:** [LeetCode 3292](https://leetcode.com/problems/minimum-number-of-valid-strings-to-form-target-ii/)

## Problem

The same problem with much longer inputs.

## Example

```text
input:  ["abc", "aaaaa", "bcdef"], "aabcdabc"
output: 3
```

## Approach

Hash every prefix of the words by length. The longest valid piece ending at `i` grows by **at most one** per step, so one pointer that only shrinks finds it; the DP then jumps back by that length.

## Complexity

- Time: O(total word length + n) hash lookups
- Space: O(total word length + n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
