# Maximum Rows Covered by Columns

**Difficulty:** Medium · **Source:** [LeetCode 2397](https://leetcode.com/problems/maximum-rows-covered-by-columns/)

## Problem

Most rows fully covered by choosing a fixed number of columns.

## Example

```text
input:  [[0, 0, 0], [1, 0, 1], [0, 1, 1], [0, 0, 1]], 2
output: 3
```

## Approach

Turn each row into a **bitmask** and try every column set of the required size.

## Complexity

- Time: O(C(n, s) * m)
- Space: O(m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
