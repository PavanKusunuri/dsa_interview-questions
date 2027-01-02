# Minimum Operations to Make a Subsequence

**Difficulty:** Hard · **Source:** [LeetCode 1713](https://leetcode.com/problems/minimum-operations-to-make-a-subsequence/)

## Problem

Fewest insertions so that `target` becomes a subsequence of the array.

## Example

```text
input:  [5, 1, 3], [9, 4, 2, 3, 4]
output: 2
```

## Approach

Map values to their **positions in target**; the part you can keep is the longest increasing subsequence of those positions.

## Complexity

- Time: O(m log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
