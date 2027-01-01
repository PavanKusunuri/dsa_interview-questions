# Longest Common Prefix Between Two Arrays

**Difficulty:** Medium · **Source:** [LeetCode 3043](https://leetcode.com/problems/find-the-length-of-the-longest-common-prefix/)

## Problem

Find the longest common digit prefix of any number from the first array and any from the second.

## Example

```text
input:  [1, 10, 100], [1000]
output: 3
```

## Approach

Put every prefix of the first array in a set, then look up prefixes of the second.

## Complexity

- Time: O((n + m) * d^2)
- Space: O(n * d^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
