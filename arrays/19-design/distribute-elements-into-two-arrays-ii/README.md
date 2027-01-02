# Distribute Elements Into Two Arrays II

**Difficulty:** Hard · **Source:** [LeetCode 3072](https://leetcode.com/problems/distribute-elements-into-two-arrays-ii/)

## Problem

Deal elements into two arrays by how many larger elements each already has.

## Example

```text
input:  [2, 1, 3, 3]
output: [2, 3, 1, 3]
```

## Approach

Keep both arrays **ordered** (sorted list or Fenwick tree) to count greater elements quickly.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
