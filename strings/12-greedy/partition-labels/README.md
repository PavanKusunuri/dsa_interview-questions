# Partition Labels

**Difficulty:** Medium · **Source:** [LeetCode 763](https://leetcode.com/problems/partition-labels/)

## Problem

Split into as many parts as possible so that each letter appears in only one part. Return the sizes.

## Example

```text
input:  "ababcbacadefegdehijhklij"
output: [9, 7, 8]
```

## Approach

A part must extend to the **last occurrence** of every letter in it. Keep stretching the end; cut when the index reaches it.

## Complexity

- Time: O(n)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
