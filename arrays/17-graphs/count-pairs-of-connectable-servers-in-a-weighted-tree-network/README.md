# Count Pairs of Connectable Servers in a Weighted Tree Network

**Difficulty:** Medium · **Source:** [LeetCode 3067](https://leetcode.com/problems/count-pairs-of-connectable-servers-in-a-weighted-tree-network/)

## Problem

For each server, count pairs in different branches at distances divisible by the signal speed.

## Example

```text
input:  [[0, 1, 1], [1, 2, 5], [2, 3, 13], [3, 4, 9], [4, 5, 2]], 1
output: [0, 4, 6, 6, 4, 0]
```

## Approach

**Root the tree at each server** and multiply the qualifying counts across branches.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
