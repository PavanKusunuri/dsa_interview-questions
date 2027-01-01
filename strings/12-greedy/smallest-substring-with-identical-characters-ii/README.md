# Shortest Longest Run after Flips

**Difficulty:** Hard · **Source:** [LeetCode 3399](https://leetcode.com/problems/smallest-substring-with-identical-characters-ii/)

## Problem

Flip at most `num_ops` bits to make the longest run of equal bits as short as possible.

## Example

```text
input:  "000001", 1
output: 2
```

## Approach

**Binary search** the run length `L`. A run of length `r` needs `r // (L + 1)` flips. For `L = 1`, compare with both alternating patterns.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
