# Sort Even and Odd Indices Independently

**Difficulty:** Easy · **Source:** [LeetCode 2164](https://leetcode.com/problems/sort-even-and-odd-indices-independently/)

## Problem

Sort even positions ascending and odd positions descending.

## Example

```text
input:  [4, 1, 2, 3]
output: [2, 3, 4, 1]
```

## Approach

**Sort the two slices separately** and interleave them.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
