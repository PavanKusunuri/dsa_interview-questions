# Rearrange K Blocks into the Target

**Difficulty:** Medium · **Source:** [LeetCode 3365](https://leetcode.com/problems/rearrange-k-substrings-to-form-target-string/)

## Problem

Split `s` into `k` equal blocks and reorder them. Can you get `t`?

## Example

```text
input:  "abcd", "cdab", 2
output: true
```

## Approach

The multisets of blocks must match.

## Complexity

- Time: O(n log k)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
