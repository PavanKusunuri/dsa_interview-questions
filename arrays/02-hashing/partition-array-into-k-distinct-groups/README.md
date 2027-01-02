# Partition Array Into K-Distinct Groups

**Difficulty:** Medium · **Source:** [LeetCode 3659](https://leetcode.com/problems/partition-array-into-k-distinct-groups/)

## Problem

Can the array be split into groups of `k` distinct values?

## Example

```text
input:  [1, 2, 3, 4], 2
output: true
```

## Approach

The length must divide by `k`, and **no value may exceed the number of groups**.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
