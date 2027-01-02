# Partition Equal Subset Sum

**Difficulty:** Medium · **Source:** [LeetCode 416](https://leetcode.com/problems/partition-equal-subset-sum/)

## Problem

Can the array be split into two halves of equal sum?

## Example

```text
input:  [1, 5, 11, 5]
output: true
```

## Approach

**Subset sum** for half the total, with the set of reachable sums stored as bits of one integer.

## Complexity

- Time: O(n * sum / word)
- Space: O(sum)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
