# Maximum Number of Non-Overlapping Substrings

**Difficulty:** Hard · **Source:** [LeetCode 1520](https://leetcode.com/problems/maximum-number-of-non-overlapping-substrings/)

## Problem

Pick the most non-overlapping substrings such that each contains **all** occurrences of every letter it uses.

## Example

```text
input:  "adefaddaccc"
output: ["e", "f", "ccc"]
```

## Approach

For each letter's first occurrence, grow the smallest valid interval (reject it if it would need to extend left). Then take intervals greedily by **earliest end**.

## Complexity

- Time: O(26 * n)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
