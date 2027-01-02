# Longest Common Subpath

**Difficulty:** Hard · **Source:** [LeetCode 1923](https://leetcode.com/problems/longest-common-subpath/)

## Problem

Length of the longest stretch shared by every path.

## Example

```text
input:  5, [[0, 1, 2, 3, 4], [2, 3, 4], [4, 0, 1, 2, 3]]
output: 2
```

## Approach

**Binary search the length** and intersect the sets of rolling hashes of that length across paths.

## Complexity

- Time: O(total log total)
- Space: O(total)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
