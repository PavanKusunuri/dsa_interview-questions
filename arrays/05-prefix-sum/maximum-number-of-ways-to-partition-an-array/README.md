# Maximum Number of Ways to Partition an Array

**Difficulty:** Hard · **Source:** [LeetCode 2025](https://leetcode.com/problems/maximum-number-of-ways-to-partition-an-array/)

## Problem

Most balanced split points after changing at most one element to `k`.

## Example

```text
input:  [2, -1, 2], 3
output: 1
```

## Approach

A change at `i` shifts the total by `d`. Count pivots by prefix value **to the left and to the right of `i`** separately.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
