# Mark Elements on Array by Performing Queries

**Difficulty:** Medium · **Source:** [LeetCode 3080](https://leetcode.com/problems/mark-elements-on-array-by-performing-queries/)

## Problem

Remaining unmarked sum after each marking query.

## Example

```text
input:  [1, 2, 2, 1, 2, 3, 1], [[1, 2], [3, 3], [4, 2]]
output: [8, 3, 0]
```

## Approach

**Sort indices by value once** and advance a single pointer across all queries.

## Complexity

- Time: O(n log n + m)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
